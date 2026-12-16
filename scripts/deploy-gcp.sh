#!/usr/bin/env bash
# Publica o Fokar no Google Cloud Run.
#
# Faz, em ordem (tudo idempotente):
#   1. ativa as APIs e cria o repositório de imagens e a conta de serviço
#   2. sobe os segredos do arquivo de ambiente para o Secret Manager
#   3. aplica as migrations e o seed do catálogo no banco de produção
#   4. builda a imagem localmente (Docker), envia e faz o deploy
#   5. agenda o cron de auto-fechamento no Cloud Scheduler
#
# Uso:
#   ./scripts/deploy-gcp.sh                 # tudo
#   ./scripts/deploy-gcp.sh --skip-migrate  # sem mexer no banco
#   ./scripts/deploy-gcp.sh --fast          # só build + push + deploy de imagem (pula infra, secrets, banco e cron)
#
# Configuração: .env.production.local (ignorado pelo git) com as variáveis de
# produção. Variáveis opcionais no ambiente:
#   GCP_PROJECT (fokar-app)  GCP_REGION (us-east1)  SERVICE (fokar)
#   ENV_FILE (.env.production.local)  MIN_INSTANCES (0)  MAX_INSTANCES (3)

set -euo pipefail

ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
cd "$ROOT"

GCP_PROJECT="${GCP_PROJECT:-fokar-app}"
GCP_REGION="${GCP_REGION:-us-east1}"
SERVICE="${SERVICE:-fokar}"
ENV_FILE="${ENV_FILE:-.env.production.local}"
MIN_INSTANCES="${MIN_INSTANCES:-0}"
MAX_INSTANCES="${MAX_INSTANCES:-3}"
REPO="fokar"
RUN_SA="fokar-run@${GCP_PROJECT}.iam.gserviceaccount.com"
REGISTRY="${GCP_REGION}-docker.pkg.dev"

SKIP_MIGRATE=0
FAST=0
for arg in "$@"; do
  case "$arg" in
    --skip-migrate) SKIP_MIGRATE=1 ;;
    --fast) FAST=1; SKIP_MIGRATE=1 ;;
    *) echo "argumento desconhecido: $arg" >&2; exit 1 ;;
  esac
done

# Viram segredos no Secret Manager; o resto vai como variável comum.
SECRET_KEYS=(
  DATABASE_URL AUTH_SECRET CRON_SECRET CONTENT_HASH_SECRET
  S3_ACCESS_KEY S3_SECRET_KEY SMTP_PASS GOOGLE_CLIENT_SECRET
  ASAAS_API_KEY ASAAS_WEBHOOK_TOKEN
)
REQUIRED_KEYS=(
  DATABASE_URL DATABASE_URL_UNPOOLED AUTH_SECRET NEXT_PUBLIC_APP_URL
  S3_ENDPOINT S3_BUCKET S3_ACCESS_KEY S3_SECRET_KEY CRON_SECRET
)
# só usadas aqui (migrations) ou no build; não vão para o serviço
LOCAL_ONLY_KEYS=(DATABASE_URL_UNPOOLED)

step() { printf '\n\033[32m==>\033[0m %s\n' "$*"; }
die() { printf '\033[31m[erro]\033[0m %s\n' "$*" >&2; exit 1; }

[[ -f "$ENV_FILE" ]] || die "$ENV_FILE não existe"
command -v gcloud >/dev/null || die "gcloud não instalado"
command -v docker >/dev/null || die "docker não instalado"

# Lê o arquivo de ambiente sem executá-lo (valores podem ter $ e espaços).
declare -A ENV
while IFS= read -r line || [[ -n "$line" ]]; do
  [[ "$line" =~ ^[[:space:]]*# || ! "$line" =~ = ]] && continue
  key="${line%%=*}"; key="${key//[[:space:]]/}"
  value="${line#*=}"
  value="${value%"${value##*[![:space:]]}"}"
  if [[ "$value" =~ ^\"([^\"]*)\"([[:space:]]+#.*)?$ ]]; then
    value="${BASH_REMATCH[1]}"
  elif [[ "$value" =~ ^\'([^\']*)\'([[:space:]]+#.*)?$ ]]; then
    value="${BASH_REMATCH[1]}"
  elif [[ "$value" =~ ^([^#]*[^[:space:]#])[[:space:]]+#.*$ ]]; then
    # comentário no fim da linha (fora de aspas): ASAAS_ENV=sandbox  # ...
    value="${BASH_REMATCH[1]}"
  fi
  [[ "$key" =~ ^[A-Z0-9_]+$ ]] && ENV["$key"]="$value"
done <"$ENV_FILE"

missing=()
for key in "${REQUIRED_KEYS[@]}"; do
  [[ -n "${ENV[$key]:-}" ]] || missing+=("$key")
done
((${#missing[@]} == 0)) || die "faltam em $ENV_FILE: ${missing[*]}"

if [[ -n "${ENV[ASAAS_ENV]:-}" && "${ENV[ASAAS_ENV]}" != "sandbox" && "${ENV[ASAAS_ENV]}" != "production" ]]; then
  die "ASAAS_ENV inválido em $ENV_FILE: '${ENV[ASAAS_ENV]}' (use 'sandbox' ou 'production')"
fi

is_secret() { local k; for k in "${SECRET_KEYS[@]}"; do [[ "$k" == "$1" ]] && return 0; done; return 1; }
is_local() { local k; for k in "${LOCAL_ONLY_KEYS[@]}"; do [[ "$k" == "$1" ]] && return 0; done; return 1; }

tmp="$(mktemp -d)"
trap 'rm -rf "$tmp"' EXIT

gcloud config set project "$GCP_PROJECT" >/dev/null

# ---------------------------------------------------------------------------
if ((FAST == 0)); then
step "APIs, repositório de imagens e conta de serviço"
gcloud services enable run.googleapis.com artifactregistry.googleapis.com \
  secretmanager.googleapis.com cloudscheduler.googleapis.com iam.googleapis.com

if ! gcloud artifacts repositories describe "$REPO" --location="$GCP_REGION" >/dev/null 2>&1; then
  gcloud artifacts repositories create "$REPO" --repository-format=docker \
    --location="$GCP_REGION" --description="Imagens do Fokar"
fi
# mantém só as 5 imagens mais recentes (o armazenamento é cobrado)
cat >"$tmp/cleanup.json" <<'EOF'
[
  {"name": "manter-recentes", "action": {"type": "Keep"}, "mostRecentVersions": {"keepCount": 5}},
  {"name": "apagar-antigas", "action": {"type": "Delete"}, "condition": {"tagState": "ANY"}}
]
EOF
gcloud artifacts repositories set-cleanup-policies "$REPO" --location="$GCP_REGION" \
  --policy="$tmp/cleanup.json" --no-dry-run >/dev/null

if ! gcloud iam service-accounts describe "$RUN_SA" >/dev/null 2>&1; then
  gcloud iam service-accounts create fokar-run --display-name="Fokar - Cloud Run"
fi

# ---------------------------------------------------------------------------
step "Segredos no Secret Manager"
secret_flags=()
env_yaml="$tmp/env.yaml"
: >"$env_yaml"
for key in "${!ENV[@]}"; do
  value="${ENV[$key]}"
  is_local "$key" && continue
  [[ -z "$value" ]] && continue
  if is_secret "$key"; then
    name="fokar-${key//_/-}"; name="${name,,}"
    if ! gcloud secrets describe "$name" >/dev/null 2>&1; then
      printf '%s' "$value" | gcloud secrets create "$name" --data-file=- \
        --replication-policy=automatic >/dev/null
      echo "  criado    $name"
    else
      current="$(gcloud secrets versions access latest --secret="$name" 2>/dev/null || true)"
      if [[ "$current" != "$value" ]]; then
        printf '%s' "$value" | gcloud secrets versions add "$name" --data-file=- >/dev/null
        echo "  atualizado $name"
      fi
    fi
    gcloud secrets add-iam-policy-binding "$name" \
      --member="serviceAccount:$RUN_SA" --role=roles/secretmanager.secretAccessor \
      >/dev/null
    secret_flags+=("$key=$name:latest")
  else
    # YAML com aspas simples: só o próprio apóstrofo precisa ser dobrado
    printf "%s: '%s'\n" "$key" "${value//\'/\'\'}" >>"$env_yaml"
  fi
done
secrets_arg="$(IFS=,; echo "${secret_flags[*]}")"
fi

# ---------------------------------------------------------------------------
if ((SKIP_MIGRATE == 0)); then
  step "Migrations e catálogo no banco de produção"
  export DATABASE_URL="${ENV[DATABASE_URL]}" DATABASE_URL_UNPOOLED="${ENV[DATABASE_URL_UNPOOLED]}"
  pnpm --filter @respondeaki/db exec prisma migrate deploy
  pnpm --filter @respondeaki/db run search:setup
  pnpm --filter @respondeaki/db run seed
  unset DATABASE_URL DATABASE_URL_UNPOOLED
fi

# ---------------------------------------------------------------------------
step "Build e envio da imagem"
tag="$(git rev-parse --short HEAD)$(git diff --quiet HEAD -- apps packages || echo "-dirty")-$(date +%Y%m%d%H%M%S)"
image="$REGISTRY/$GCP_PROJECT/$REPO/web:$tag"
gcloud auth configure-docker "$REGISTRY" --quiet >/dev/null 2>&1
docker build -f apps/web/Dockerfile \
  --build-arg NEXT_PUBLIC_APP_URL="${ENV[NEXT_PUBLIC_APP_URL]}" \
  --build-arg S3_ENDPOINT="${ENV[S3_ENDPOINT]}" \
  -t "$image" .
docker push "$image"

# ---------------------------------------------------------------------------
step "Deploy no Cloud Run ($SERVICE, $GCP_REGION)"
if ((FAST == 1)); then
  gcloud run deploy "$SERVICE" \
    --image="$image" \
    --region="$GCP_REGION"
else
  gcloud run deploy "$SERVICE" \
    --image="$image" \
    --region="$GCP_REGION" \
    --service-account="$RUN_SA" \
    --allow-unauthenticated \
    --port=8080 \
    --cpu=1 --memory=1Gi \
    --cpu-boost \
    --concurrency=80 \
    --min-instances="$MIN_INSTANCES" \
    --max-instances="$MAX_INSTANCES" \
    --env-vars-file="$env_yaml" \
    --set-secrets="$secrets_arg"
fi

url="$(gcloud run services describe "$SERVICE" --region="$GCP_REGION" --format='value(status.url)')"

# ---------------------------------------------------------------------------
if ((FAST == 0)); then
step "Cron de auto-fechamento (a cada 15 min)"
cron_args=(
  --location="$GCP_REGION" --schedule="*/15 * * * *" --time-zone="America/Sao_Paulo"
  --uri="$url/api/cron/auto-close" --http-method=POST
  --attempt-deadline=60s
)
auth_header="Authorization=Bearer ${ENV[CRON_SECRET]}"
if gcloud scheduler jobs describe fokar-auto-close --location="$GCP_REGION" >/dev/null 2>&1; then
  gcloud scheduler jobs update http fokar-auto-close "${cron_args[@]}" \
    --update-headers="$auth_header" >/dev/null
else
  gcloud scheduler jobs create http fokar-auto-close "${cron_args[@]}" \
    --headers="$auth_header" >/dev/null
fi
fi

step "Pronto"
echo "Serviço: $url"
echo "Site:    ${ENV[NEXT_PUBLIC_APP_URL]}"
