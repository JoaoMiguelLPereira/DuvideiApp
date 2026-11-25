# Fokar

> Antes chamado RespondeAki. Os nomes internos (pacotes `@respondeaki/*`, banco,
> Docker) continuam os mesmos.

Plataforma acadêmica com três pilares: **biblioteca colaborativa de PDFs** (provas, resumos,
listas, gabaritos), **cronômetro de estudo** com estatísticas e **dúvidas da turma**.

> Status: **Fase 2 concluída e validada**. Além da Fase 1 (curtir/salvar, minha biblioteca,
> moderação, thumbnail, busca e paginação), agora há: **metas semanais**, **heatmap** (na UI e no
> perfil), **perfil público `/u/[handle]`** com **imagem OG** para compartilhar, **edição de perfil**
> (bio/faculdade/curso), **sessões públicas** e **Pomodoro de verdade** (ciclos foco/pausa).
> As fases 3–5 estão descritas no fim deste documento.

---

## Stack

| Camada | Escolha |
|---|---|
| App | Next.js 15.5 (App Router) + React 19 + TypeScript |
| Estilo | Tailwind CSS 4 + componentes próprios no estilo shadcn/ui |
| Banco | PostgreSQL 16 + Prisma 6.19 |
| Auth | Auth.js v5 (credenciais, sessão JWT) — Google OAuth entra depois |
| Storage | S3-compatível: **RustFS** em dev, Cloudflare R2 em produção |
| Validação | Zod 4 (schemas compartilhados em `packages/core`) |
| PDF | `pdf-lib` (páginas + validação) no servidor |
| Testes | Vitest (lógica pura) |
| Infra local | Docker Compose (Postgres, RustFS, Mailpit, Adminer) |

Node **24** (`.nvmrc`). Prisma 7 e pg-boss 12 exigem Node ≥ 20/22; por isso o projeto fixa
`prisma@6.19` (estável, roda em Node ≥ 18.18) e dispensa fila externa nesta fase.

## Estrutura

```
apps/web/                 Next.js (páginas + rotas de API)
  src/app/(auth)/         entrar e cadastrar
  src/app/(app)/          painel, biblioteca, enviar (protegidas)
  src/app/api/            auth, register, documents, study-sessions, me/stats, cron
  src/server/             serviços de domínio (users, documents, study)
  src/lib/                auth, storage (S3), sessão, utilitários
packages/core/            schemas Zod + estatísticas de estudo (puro, testável)
packages/db/              schema Prisma, migrations, seed, client singleton
docker-compose.yml        Postgres 55432, RustFS 9000/9001, Mailpit 1025/8025, Adminer 8080
```

## Como rodar

Pré-requisitos: Node 24, pnpm (via corepack) e Docker.

```bash
nvm use                 # Node 24
corepack enable         # habilita pnpm
pnpm install            # instala o workspace

cp .env.example .env    # ajuste os segredos se quiser
docker compose up -d    # banco, storage, e-mail e adminer

pnpm db:migrate         # cria/atualiza o schema (prisma migrate dev)
pnpm db:seed            # catálogo de exemplo: 3 faculdades, 7 cursos, 29 matérias
pnpm db:search          # cria a extensão pg_trgm + índices de busca (1x por banco)
pnpm dev                # http://localhost:3000
```

Build de produção:

```bash
pnpm build && pnpm start
```

### Serviços locais

| Serviço | URL | Credenciais |
|---|---|---|
| App | http://localhost:3000 | crie sua conta em `/cadastrar` |
| Postgres | `localhost:55432` | `respondeaki` / `respondeaki` |
| RustFS (S3) | http://localhost:9000 | `respondeaki` / `respondeaki123` |
| RustFS Console | http://localhost:9001 | `respondeaki` / `respondeaki123` |
| Mailpit (e-mails) | http://localhost:8025 | — |
| Adminer (banco) | http://localhost:8080 | servidor `db`, usuário/senha acima |

> **Portas:** 5432 e 5433 já estavam ocupadas nesta máquina, por isso o Postgres do container
> publica em **55432**. A porta do host está em `docker-compose.yml`; o valor correspondente
> fica em `DATABASE_URL`.

### Scripts

| Comando | O que faz |
|---|---|
| `pnpm dev` / `pnpm build` / `pnpm start` | app Next (env do `.env` via dotenv-cli) |
| `pnpm db:migrate` | `prisma migrate dev` |
| `pnpm db:deploy` | `prisma migrate deploy` (produção) |
| `pnpm db:seed` | popula o catálogo (idempotente) |
| `pnpm db:search` | extensão `pg_trgm` + índices GIN de busca |
| `pnpm db:studio` | Prisma Studio |
| `pnpm test` | Vitest (17 testes de `packages/core`) |
| `pnpm typecheck` | `tsc --noEmit` em todos os pacotes |
| `pnpm lint` | ESLint (flat config, `--max-warnings=0`) |
| `pnpm docker:up` / `docker:down` / `docker:reset` | infra local (`reset` apaga volumes) |

---

## Decisões de arquitetura

**Upload em duas etapas (presigned).** O browser pede `POST /api/documents/upload-url`, recebe
uma URL assinada por 10 min e envia o PDF **direto ao storage** — o binário não trafega pelo
servidor Next. Depois chama `POST /api/documents` com o `fileKey`, e só então o servidor:

1. confere que a chave pertence ao usuário (`uploads/{userId}/…`);
2. lê o objeto e valida a assinatura `%PDF-`;
3. calcula **sha256** e o número de páginas com `pdf-lib` (nada vindo do cliente é confiável);
4. bloqueia duplicata na mesma matéria (`@@unique([sha256, subjectId])` → HTTP 409);
5. move para a chave canônica `documents/{subjectId}/{sha256}.pdf` (o mesmo conteúdo nunca
   ocupa espaço duas vezes).

O bucket e o CORS são garantidos pela aplicação (`ensureBucket()`), sem container `mc init`,
funcionando igual em RustFS e Cloudflare R2.

**Cronômetro autoritativo no servidor.** `startedAt` é gravado pelo servidor; `pause`, `resume`
e `finish` acumulam `pausedSeconds` e a duração final é calculada no backend. O cliente apenas
desenha o contador. Consequências: fechar a aba ou trocar de dispositivo não perde a sessão,
e não é possível inflar horas mexendo no relógio do computador. Só existe **uma sessão ativa
por usuário** (HTTP 409 na segunda) e sessões abertas há mais de 8h são fechadas como
`ABANDONED`.

**Entrega de PDF com permissão.** `GET /api/documents/[id]/file` valida a sessão, checa a
visibilidade (aprovado ou autor), conta visualização/download e devolve o PDF com
`Content-Disposition` e `X-Content-Type-Options: nosniff`. Nunca há link público permanente.
Para produção com arquivos grandes, o próximo passo é redirecionar para uma URL assinada de
60s em vez de passar o binário pelo servidor.

**Moderação reativa.** Upload entra como `APPROVED` (boa UX); denúncias e remoção ficam com a
moderação. O enum `PENDING` já existe para ligar fila de aprovação quando o volume crescer.

**Visibilidade.** A biblioteca mostra documentos aprovados + os do próprio autor (rascunhos),
com busca por título/descrição e filtro por tipo. A busca usa `ILIKE` nesta fase; a troca para
full-text do Postgres (`tsvector` + `pg_trgm`) está prevista para a Fase 1.5.

## API atual

```
POST   /api/register                     cadastro (REST, reutilizável pelo app)
GET    /api/auth/csrf · POST /api/auth/callback/credentials · /api/auth/session
POST   /api/documents/upload-url         URL assinada + fileKey
POST   /api/documents/thumbnail-url      URL assinada para a capa (webp)
POST   /api/documents                    valida PDF e cria o registro (aceita thumbnailKey)
GET    /api/documents?q=&type=&subjectId=&cursor=   → { documents, nextCursor }
GET    /api/documents/:id/file[?download=1]
GET    /api/documents/:id/thumbnail
POST   /api/documents/:id/like           alterna curtida → { liked, likesCount }
POST   /api/documents/:id/save           alterna salvamento → { saved }
GET    /api/me/saves                     minha biblioteca
POST   /api/reports                      denunciar documento
GET    /api/admin/reports                fila de denúncias abertas (moderador+)
PATCH  /api/admin/reports/:id            { action: resolved|dismissed }
PATCH  /api/admin/documents/:id          { status: APPROVED|REJECTED|REMOVED }
POST   /api/study-sessions               inicia (startedAt do servidor)
GET    /api/study-sessions               sessão ativa + resumo + recentes
PATCH  /api/study-sessions/:id           { action: pause|resume|finish|note }
GET    /api/me/stats                     resumo (hoje, 7 dias, streak, heatmap)
GET|PUT /api/goals                       metas semanais (min/semana)
PATCH  /api/me/profile                   bio, faculdade e curso
GET    /api/users/:handle                perfil público (heatmap + top matérias + docs)
GET|POST /api/cron/auto-close            fecha sessões > 8h (Bearer CRON_SECRET)
```

### Perfil público

Cada usuário tem uma página pública em `/u/[handle]` (sem login) que mostra: nome, bio,
faculdade/curso, total estudado, sequência, heatmap das últimas 17 semanas, matérias mais
estudadas e materiais aprovados. **Só aparecem sessões marcadas como "Publicar no perfil"** —
nada privado vaza. A imagem de compartilhamento (WhatsApp/Instagram) é gerada automaticamente
em `/u/[handle]/opengraph-image`.

### Promover um moderador

O painel `/moderacao` só aparece para quem tem papel `MODERATOR` ou `ADMIN`. Para promover
alguém (não há tela de gestão de papéis ainda):

```bash
PGPASSWORD=respondeaki psql -h 127.0.0.1 -p 55432 -U respondeaki -d respondeaki \
  -c "UPDATE \"User\" SET role='MODERATOR' WHERE email='voce@exemplo.com';"
```

Agende o cron em produção (a cada 15 min):

```bash
curl -H "Authorization: Bearer $CRON_SECRET" https://seudominio.com/api/cron/auto-close
```


## Modelo de dados

`Institution → Course → Subject` (catálogo) · `User` (handle público, fuso, reputação) ·
`Document` (+ `DocumentLike`, `DocumentSave`, `DocumentReport`) · `StudySession`, `StudyGoal` ·
`Post`, `Answer`, `Comment`, `Vote` · `Report`, `Notification`.

Todas as relações e índices estão em `packages/db/prisma/schema.prisma`.

## Segurança e conformidade

- Senha com bcrypt (12 rounds), e-mail único, `@handle` gerado e desambiguado.
- Zod em toda entrada (form, REST e server actions); redirecionamentos só para caminhos internos.
- Middleware faz checagem otimista do cookie; a autorização real acontece nos layouts e rotas
  (`auth()`), nunca só no middleware.
- PDF limitado a 25 MB, validado por assinatura, com chave derivada do hash — o nome enviado
  pelo cliente nunca vira caminho no storage.
- Headers: `X-Frame-Options: SAMEORIGIN` (viewer), `nosniff`, `Referrer-Policy`,
  `Permissions-Policy`.
- **LGPD (pendente na Fase 4):** consentimento explícito, política de privacidade, exportação
  dos dados e exclusão de conta com purge dos PDFs.
- **Direitos autorais:** o cadastro já informa a responsabilidade do uploader; falta o fluxo de
  takedown na moderação.

## Desvios em relação ao plano inicial (e por quê)

1. **MinIO → RustFS.** As imagens `minio/minio` saíram do Docker Hub e o `quay.io` passou a
   exigir autenticação. RustFS é S3-compatível, Apache 2.0, publica 9000/9001 e funciona com o
   mesmo SDK — para produção continua valendo Cloudflare R2.
2. **pg-boss → auto-close preguiçoso + endpoint de cron.** Nesta fase não há job que justifique
   um processo de fila (a thumbnail será gerada no browser). O fechamento de sessões > 8h
   acontece ao ler as sessões e também via `/api/cron/auto-close`. Quando entrarem e-mails e
   notificações, a fila pode voltar sem mudar o domínio.

## Próximas fases

| Fase | Escopo |
|---|---|
| ~~**1**~~ | ~~curtir/salvar, minha biblioteca, denúncias + painel de moderação, thumbnail da 1ª página no browser, busca por trigramas, paginação por cursor~~ ✅ |
| ~~**2**~~ | ~~metas semanais, heatmap na UI, perfil público `/u/[handle]` + imagem OG, Pomodoro de verdade~~ ✅ |
| **3** | posts com Markdown + LaTeX, respostas, votos, resposta aceita, notificações in-app/e-mail, reputação |
| **4** | rate limiting, Sentry, backups, LGPD (exportar/apagar), termos de uso, deploy (Vercel + Neon/R2 ou VPS com Docker) |
| **5** | app Expo consumindo a mesma API REST |

## Problemas comuns

- **`ERR_PNPM_IGNORED_BUILDS`**: rode `pnpm approve-builds --all`. O pnpm 12 usa a chave
  `allowBuilds` em `pnpm-workspace.yaml` (já configurada).
- **`P1002` do Prisma (advisory lock)**: outro `prisma migrate dev` ficou aberto. Encerre o
  processo (`pkill -f "prisma migrate dev"`) e rode de novo.
- **Porta ocupada no `docker compose up`**: ajuste a porta do host no `docker-compose.yml` e o
  `DATABASE_URL` correspondente.
- **Upload 403/CORS**: confira se `NEXT_PUBLIC_APP_URL` bate com a origem usada no browser; o
  bucket é criado no primeiro upload.

