#!/usr/bin/env bash
# Sobe a stack local do RespondeAki: Postgres + RustFS + Mailpit + Adminer,
# aplica migrations, garante o catálogo de exemplo e inicia o Next em dev.
#
# Uso:
#   scripts/dev-up.sh             # infra + migrations + seed (se vazio) + pnpm dev
#   scripts/dev-up.sh --infra     # só os containers (sem migrations e sem app)
#   scripts/dev-up.sh --seed      # força o seed mesmo com catálogo já populado
#   scripts/dev-up.sh --reset     # docker compose down -v antes de tudo (banco limpo)
#   scripts/dev-up.sh --dry-run   # mostra os comandos sem executar nada
#   scripts/dev-up.sh --verbose   # modo detalhado (bash -x) para diagnóstico
#   scripts/dev-up.sh -- --turbo  # repassa argumentos extras para o `pnpm dev`

set -euo pipefail

ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
cd "$ROOT"

if [[ -t 1 ]]; then
  C_OK=$'\e[32m'; C_WARN=$'\e[33m'; C_ERR=$'\e[31m'; C_DIM=$'\e[2m'; C_OFF=$'\e[0m'
else
  C_OK=; C_WARN=; C_ERR=; C_DIM=; C_OFF=
fi

step() { printf '%s==>%s %s\n' "$C_OK" "$C_OFF" "$*"; }
warn() { printf '%s[aviso]%s %s\n' "$C_WARN" "$C_OFF" "$*" >&2; }
die()  { printf '%s[erro]%s %s\n' "$C_ERR" "$C_OFF" "$*" >&2; exit 1; }

DRY_RUN=0
INFRA_ONLY=0
FORCE_SEED=0
RESET=0
VERBOSE=0
APP_ARGS=()

while [[ $# -gt 0 ]]; do
  case "$1" in
    -h|--help) sed -n '2,12p' "${BASH_SOURCE[0]}" | sed 's/^# \{0,1\}//'; exit 0 ;;
    --infra) INFRA_ONLY=1; shift ;;
    --seed) FORCE_SEED=1; shift ;;
    --reset) RESET=1; shift ;;
    --dry-run|-n) DRY_RUN=1; shift ;;
    --verbose|-v) VERBOSE=1; shift ;;
    --) shift; APP_ARGS=("$@"); break ;;
    *) APP_ARGS+=("$1"); shift ;;
  esac
done

if (( VERBOSE )); then set -x; fi

run() {
  if (( DRY_RUN )); then
    printf '%s  $ %s%s\n' "$C_DIM" "$*" "$C_OFF"
    return 0
  fi
  "$@"
}

# ---------------------------------------------------------------------------
# 1. Node 24 (.nvmrc) — Node < 22.12 quebra o build/dev com ERR_REQUIRE_ESM
#    (o tailwind 4 exige require(esm), só disponível a partir do Node 22.12)
# ---------------------------------------------------------------------------
export NVM_DIR="${NVM_DIR:-$HOME/.nvm}"

# node >= 22.12 ?
node_ok() {
  node -e 'const [a,b]=process.versions.node.split(".").map(Number); process.exit(a>22||(a===22&&b>=12)?0:1)' 2>/dev/null
}

# prefixa um diretório de binários no PATH
prepend_path() {
  PATH="$1:$PATH"
  export PATH
  hash -r 2>/dev/null || true
}

print_services() {
  printf '  Postgres   localhost:55432  (respondeaki/respondeaki)\n  Adminer    http://localhost:8080\n  RustFS     http://localhost:9001\n  Mailpit    http://localhost:8025\n'
}

if (( ! DRY_RUN )); then
  # 1a) nvm, quando disponível (o nvm.sh não é compatível com `set -u`)
  if [[ -s "$NVM_DIR/nvm.sh" ]]; then
    set +u
    # shellcheck disable=SC1091
    . "$NVM_DIR/nvm.sh" || true
    # checa se a função existe de fato: o nvm.sh pode retornar != 0 sem falhar
    if [[ "$(type -t nvm 2>/dev/null)" == "function" ]]; then
      # mostrando a saída do nvm: antes ela era engolida e escondia a causa real
      if ! nvm_out="$(nvm use --silent 2>&1)"; then
        warn "nvm use falhou: ${nvm_out:-sem mensagem do nvm}"
      fi
      unset -v nvm_out 2>/dev/null || true
    else
      warn "nvm não carregou de $NVM_DIR/nvm.sh (seguindo sem nvm)"
    fi
    set -u
  fi

  # 1b) fallback: maior versão instalada em $NVM_DIR/versions/node (independe do nvm)
  if ! node_ok; then
    for bin in $(printf '%s\n' "$NVM_DIR"/versions/node/v*/bin | sort -Vr); do
      [[ -x "$bin/node" ]] || continue
      prepend_path "$bin"
      node_ok && { warn "usando $("$bin/node" -v) direto de $bin (nvm indisponível nesta sessão)"; break; }
    done
  fi

  # 1c) pnpm também pode não estar no PATH de sessões antigas
  if ! command -v pnpm >/dev/null 2>&1; then
    for dir in "${PNPM_HOME:-}/bin" "$HOME/.local/share/pnpm/bin" "$HOME/.local/bin"; do
      [[ -n "$dir" && -x "$dir/pnpm" ]] && { prepend_path "$dir"; break; }
    done
  fi

  command -v pnpm >/dev/null 2>&1 \
    || die "pnpm não encontrado no PATH. Rode: corepack enable (ou npm i -g pnpm) e reabra o terminal."

  # 1d) validação final, com instruções acionáveis
  if ! node_ok; then
    die "Node $(node -v 2>/dev/null || echo '?') ($(command -v node 2>/dev/null || echo 'não encontrado')) < 22.12.
     O Tailwind 4 usa require(esm), que só existe a partir do Node 22.12.
     Tente: source ~/.bashrc      (carrega o nvm e ativa o Node 24 do .nvmrc)
        ou: nvm install 24 && nvm use
        ou: abra um terminal novo (o .bashrc atual já carrega o nvm)."
  fi

  command -v docker >/dev/null 2>&1 || die "Docker não encontrado."
  step "Node $(node -v) ($(command -v node)) · pnpm $(pnpm -v) · $(docker --version)"
fi

# ---------------------------------------------------------------------------
# 2. Daemon do Docker
# ---------------------------------------------------------------------------
if (( ! DRY_RUN )) && ! docker info >/dev/null 2>&1; then
  if [[ -t 0 ]]; then
    warn "Daemon do Docker parado — tentando iniciar (vai pedir a senha do sudo)…"
    sudo systemctl start docker || true
  else
    warn "Daemon do Docker parado e sem terminal interativo para o sudo."
  fi
  if ! docker info >/dev/null 2>&1; then
    die "Docker indisponível. Tente: sudo systemctl enable --now docker
     Se o erro for permissão em /var/run/docker.sock: sudo usermod -aG docker \$USER (e reabra a sessão)."
  fi
fi

# ---------------------------------------------------------------------------
# 3. Containers
# ---------------------------------------------------------------------------
if (( RESET )); then
  step "Apagando volumes (docker compose down -v)…"
  run docker compose down -v
fi

step "Subindo infra: Postgres 55432, RustFS 9000/9001, Mailpit 1025/8025, Adminer 8080…"
run docker compose up -d

if (( ! DRY_RUN )); then
  step "Aguardando o Postgres ficar healthy…"
  for i in $(seq 1 40); do
    status="$(docker inspect -f '{{if .State.Health}}{{.State.Health.Status}}{{else}}none{{end}}' \
      respondeaki-db 2>/dev/null || echo missing)"
    [[ "$status" == "healthy" ]] && { step "Postgres pronto em localhost:55432."; break; }
    (( i == 40 )) && die "Postgres não ficou healthy (status: $status). Veja: docker compose logs db"
    sleep 1.5
  done
fi

# com --infra paramos aqui: containers de pé, sem mexer no banco nem subir o app
if (( INFRA_ONLY )); then
  step "Infra pronta; migrations/app não executados (--infra)."
  print_services
  exit 0
fi

# ---------------------------------------------------------------------------
# 4. .env (schema usa directUrl=env("DATABASE_URL_UNPOOLED"))
# ---------------------------------------------------------------------------
if [[ ! -f .env ]]; then
  warn ".env ausente — copiando de .env.example"
  run cp .env.example .env
fi

if [[ -f .env ]] && ! grep -q '^DATABASE_URL_UNPOOLED=' .env; then
  db_url="$(grep -E '^DATABASE_URL=' .env | head -1 | cut -d= -f2- | tr -d '"')"
  warn "DATABASE_URL_UNPOOLED ausente — adicionando ao .env (mesma URL do dev)"
  run bash -c 'printf "\n# Conexao direta usada pelo Prisma Migrate (directUrl).\nDATABASE_URL_UNPOOLED=\"%s\"\n" "$1" >> .env' \
    _ "${db_url:-postgresql://respondeaki:respondeaki@localhost:55432/respondeaki?schema=public}"
fi

# ---------------------------------------------------------------------------
# 5. Dependências, Prisma Client, migrations e busca
# ---------------------------------------------------------------------------
if [[ ! -d node_modules ]]; then
  step "Instalando dependências (pnpm install)…"
  run pnpm install
fi

step "Gerando Prisma Client…"
run pnpm --filter @respondeaki/db generate

step "Aplicando migrations (prisma migrate deploy)…"
run pnpm db:deploy

step "Criando extensão pg_trgm + índices de busca…"
run pnpm db:search

# ---------------------------------------------------------------------------
# 6. Seed apenas se o catálogo estiver vazio (ou com --seed)
# ---------------------------------------------------------------------------
count=0
if (( ! DRY_RUN )); then
  count="$(docker exec respondeaki-db psql -U respondeaki -d respondeaki -tAc \
    'SELECT count(*) FROM "Institution"' 2>/dev/null | tr -d '[:space:]' || echo 0)"
fi
if (( FORCE_SEED )); then
  step "Populando catálogo de exemplo (forçado por --seed)…"
  run pnpm db:seed
elif (( DRY_RUN )); then
  step "Seed do catálogo (somente se o banco estiver vazio)…"
  run pnpm db:seed
elif [[ "${count:-0}" == "0" ]]; then
  step "Populando catálogo de exemplo (banco vazio)…"
  run pnpm db:seed
else
  step "Catálogo já populado (${count} instituições) — seed ignorado (use --seed para forçar)."
fi

# ---------------------------------------------------------------------------
# 7. App
# ---------------------------------------------------------------------------
step "Iniciando o app (pnpm dev) em http://localhost:3000 …"
run pnpm dev ${APP_ARGS[@]+"${APP_ARGS[@]}"}

