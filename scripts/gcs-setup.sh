#!/usr/bin/env bash
# Cria e configura o bucket de arquivos do Fokar no Google Cloud Storage:
# bucket privado, CORS para o upload direto do browser, expiração de uploads
# abandonados, conta de serviço só com acesso a esse bucket e chave HMAC
# (a API S3 que o app usa). Idempotente: pode rodar de novo sem estragar nada.
#
# Pré-requisitos: gcloud instalado, `gcloud auth login` feito e um projeto com
# faturamento ativo (os créditos do Google AI Pro entram nessa conta).
#
# Uso:
#   GCP_PROJECT=meu-projeto GCS_BUCKET=fokar-arquivos-xyz \
#   APP_URL=https://meu-dominio ./scripts/gcs-setup.sh
#
# Variáveis opcionais:
#   GCS_LOCATION  região do bucket (padrão us-east1, dentro do nível grátis de
#                 5 GB; southamerica-east1 fica em São Paulo, mais perto dos
#                 usuários, mas sai do nível grátis e consome os créditos)
#   SA_NAME       nome da conta de serviço (padrão fokar-storage)
#   GCS_ENV_OUT   arquivo onde gravar as variáveis (com o segredo) em vez de
#                 imprimi-las, ex.: .env.production.local

set -euo pipefail

: "${GCP_PROJECT:?defina GCP_PROJECT (ID do projeto no Google Cloud)}"
: "${GCS_BUCKET:?defina GCS_BUCKET (nome único no mundo todo, ex.: fokar-arquivos-1a2b)}"
: "${APP_URL:?defina APP_URL (ex.: https://fokar.com.br), usado no CORS}"
GCS_LOCATION="${GCS_LOCATION:-us-east1}"
SA_NAME="${SA_NAME:-fokar-storage}"
SA_EMAIL="${SA_NAME}@${GCP_PROJECT}.iam.gserviceaccount.com"
APP_URL="${APP_URL%/}"

command -v gcloud >/dev/null || {
  echo "gcloud não encontrado: https://cloud.google.com/sdk/docs/install" >&2
  exit 1
}

tmp="$(mktemp -d)"
trap 'rm -rf "$tmp"' EXIT

echo "==> Projeto $GCP_PROJECT"
gcloud config set project "$GCP_PROJECT" >/dev/null
gcloud services enable storage.googleapis.com iam.googleapis.com

echo "==> Bucket gs://$GCS_BUCKET ($GCS_LOCATION)"
if ! gcloud storage buckets describe "gs://$GCS_BUCKET" >/dev/null 2>&1; then
  # privado: nada fica público, o app lê pelo servidor e envia por URL assinada
  gcloud storage buckets create "gs://$GCS_BUCKET" \
    --location="$GCS_LOCATION" \
    --default-storage-class=STANDARD \
    --uniform-bucket-level-access \
    --public-access-prevention
fi

# o browser faz PUT direto na URL assinada; GCS usa o próprio formato de CORS
cat >"$tmp/cors.json" <<EOF
[
  {
    "origin": ["$APP_URL"],
    "method": ["GET", "PUT", "HEAD"],
    "responseHeader": ["Content-Type", "ETag"],
    "maxAgeSeconds": 3000
  }
]
EOF

# uploads/ guarda envios não publicados; quem não termina deixaria lixo para
# sempre (mesma regra que o app aplica sozinho no MinIO/RustFS)
cat >"$tmp/lifecycle.json" <<'EOF'
{
  "rule": [
    {
      "action": { "type": "Delete" },
      "condition": { "age": 1, "matchesPrefix": ["uploads/"] }
    },
    {
      "action": { "type": "AbortIncompleteMultipartUpload" },
      "condition": { "age": 1 }
    }
  ]
}
EOF

echo "==> CORS e expiração de uploads/"
gcloud storage buckets update "gs://$GCS_BUCKET" \
  --cors-file="$tmp/cors.json" \
  --lifecycle-file="$tmp/lifecycle.json"

echo "==> Conta de serviço $SA_EMAIL"
if ! gcloud iam service-accounts describe "$SA_EMAIL" >/dev/null 2>&1; then
  gcloud iam service-accounts create "$SA_NAME" \
    --display-name="Fokar - arquivos do app"
fi

# só ler/gravar/apagar objetos deste bucket; nada no resto do projeto
gcloud storage buckets add-iam-policy-binding "gs://$GCS_BUCKET" \
  --member="serviceAccount:$SA_EMAIL" \
  --role="roles/storage.objectUser" >/dev/null

echo "==> Chave HMAC"
existing="$(gcloud storage hmac list --service-account="$SA_EMAIL" \
  --format='value(accessId)' 2>/dev/null | head -n1 || true)"
if [[ -n "$existing" ]]; then
  echo "Já existe uma chave HMAC ($existing). O segredo só aparece na criação;"
  echo "se você não o guardou, crie outra com:"
  echo "  gcloud storage hmac create $SA_EMAIL"
  echo "e desative a antiga em Cloud Storage → Configurações → Interoperabilidade."
  exit 0
fi

gcloud storage hmac create "$SA_EMAIL" --format=json >"$tmp/hmac.json"
access_id="$(sed -n 's/.*"accessId": *"\([^"]*\)".*/\1/p' "$tmp/hmac.json" | head -n1)"
secret="$(sed -n 's/.*"secret": *"\([^"]*\)".*/\1/p' "$tmp/hmac.json" | head -n1)"

vars="S3_ENDPOINT=\"https://storage.googleapis.com\"
S3_REGION=\"auto\"
S3_BUCKET=\"$GCS_BUCKET\"
S3_ACCESS_KEY=\"$access_id\"
S3_SECRET_KEY=\"$secret\"
S3_FORCE_PATH_STYLE=\"true\"
S3_MANAGE_BUCKET=\"false\""

if [[ -n "${GCS_ENV_OUT:-}" ]]; then
  # grava num arquivo só do dono em vez de mostrar o segredo no terminal
  (umask 077 && printf '%s\n' "$vars" >"$GCS_ENV_OUT")
  echo
  echo "Pronto. Variáveis de produção salvas em $GCS_ENV_OUT (permissão 600)."
  echo "O segredo não pode ser recuperado depois: guarde esse arquivo."
else
  echo
  echo "Pronto. Coloque no ambiente de produção (e no build, por causa da CSP)."
  echo "O segredo não é mostrado de novo: guarde agora."
  echo
  printf '%s\n' "$vars"
fi
