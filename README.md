# Fokar

Plataforma acadêmica: biblioteca colaborativa de PDFs, aulas, cronômetro de estudo com
estatísticas e comunidade (feed, amigos, ranking).

> Antes chamado RespondeAki — pacotes `@respondeaki/*`, banco e Docker mantêm o nome antigo.

## Stack

Next.js 15 (App Router) · React 19 · TypeScript · Tailwind 4 · PostgreSQL 16 + Prisma 6 ·
Auth.js v5 · Storage S3-compatível · Zod · Vitest · app mobile em `apps/mobile`.

## Estrutura

```
apps/web/        Next.js (páginas + rotas de API)
apps/mobile/     app mobile
packages/core/   schemas Zod e lógica pura
packages/db/     schema Prisma, migrations e seed
scripts/         dev-up.sh e scripts de setup
```

## Rodando localmente

Pré-requisitos: Node 24 (`.nvmrc`), pnpm e Docker.

```bash
nvm use && corepack enable
pnpm install
cp .env.example .env
docker compose up -d
pnpm db:migrate && pnpm db:seed && pnpm db:search
pnpm dev                # http://localhost:3000
```

Ou tudo de uma vez: `scripts/dev-up.sh` (sobe a infra, migra, faz seed se vazio e roda o app).

| Serviço | Endereço |
|---|---|
| App | http://localhost:3000 |
| Postgres | `localhost:55432` (`respondeaki` / `respondeaki`) |
| Storage S3 (RustFS) | http://localhost:9000 · console :9001 |
| Mailpit (e-mails de dev) | http://localhost:8025 |
| Adminer | http://localhost:8080 |

As variáveis de ambiente estão documentadas em [`.env.example`](.env.example). Integrações
opcionais (Google OAuth, Asaas, RevenueCat, push, tutor) ficam desligadas quando a chave está vazia.

## Scripts

| Comando | O que faz |
|---|---|
| `pnpm dev` / `build` / `start` | app web |
| `pnpm db:migrate` / `db:deploy` | migrations (dev / produção) |
| `pnpm db:seed` | popula o catálogo |
| `pnpm db:search` | índices de busca (`pg_trgm`) |
| `pnpm db:studio` | Prisma Studio |
| `pnpm test` / `typecheck` / `lint` | qualidade |

## Problemas comuns

- **Erro de ESM / `magic-string` no build:** Node antigo no PATH — rode `nvm use`.
- **`P1001` (banco inacessível):** Docker parado — `docker compose up -d` e espere o `db` ficar *healthy*.
- **`DATABASE_URL_UNPOOLED` ausente:** em dev, use o mesmo valor de `DATABASE_URL`.
- **E-mail de verificação não chega:** em dev ele cai no Mailpit (http://localhost:8025).
