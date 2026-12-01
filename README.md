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
scripts/dev-up.sh         bootstrap local: infra + migrations + seed + dev (alias `raki`)
docker-compose.yml        Postgres 55432, RustFS 9000/9001, Mailpit 1025/8025, Adminer 8080
```

## Como rodar

Pré-requisitos: Node 24, pnpm (via corepack) e Docker.

```bash
nvm use                 # Node 24
corepack enable         # habilita pnpm
pnpm install            # instala o workspace

cp .env.example .env    # ajuste os segredos se quiser
sudo systemctl enable --now docker   # se o daemon ainda não estiver ativo
docker compose up -d    # banco, storage, e-mail e adminer
docker compose ps       # espere o "db" ficar (healthy) antes de migrar

pnpm db:migrate         # cria/atualiza o schema (prisma migrate dev)
pnpm db:seed            # catálogo de exemplo: 3 faculdades, 7 cursos, 29 matérias
pnpm db:search          # cria a extensão pg_trgm + índices de busca (1x por banco)
pnpm dev                # http://localhost:3000
```

Build de produção:

```bash
pnpm build && pnpm start
```

### Um comando só: `raki`

`scripts/dev-up.sh` faz o caminho completo — `nvm use` (Node 24), sobe o Docker se preciso,
`docker compose up -d`, espera o Postgres ficar *healthy*, garante `.env`/`DATABASE_URL_UNPOOLED`,
gera o Prisma Client, roda `migrate deploy` + `pg_trgm`, faz o seed **só se o catálogo estiver
vazio** e por fim executa `pnpm dev`. É idempotente: pode rodar todo dia.

```bash
ln -s "$PWD/scripts/dev-up.sh" ~/.local/bin/raki   # opcional: sem depender do alias
raki               # infra + migrations + seed (se vazio) + app em :3000
raki --infra       # só os containers (db, storage, mailpit, adminer) — sem migrations/app
raki --seed        # força o seed mesmo com o catálogo populado
raki --reset       # docker compose down -v (banco zerado) e refaz tudo
raki --dry-run     # imprime os comandos sem executar
raki --verbose     # modo detalhado (bash -x) para diagnosticar
raki -- --turbo    # argumentos extras vão para o `pnpm dev`
```

Atalhos opcionais no `~/.bashrc` (já adicionados nesta máquina): `raki`, `raki-infra`,
`raki-reset` e `raki-stop` (`docker compose down` mantendo os volumes).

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
> fica em `DATABASE_URL` **e** em `DATABASE_URL_UNPOOLED` (o `directUrl` do schema, usado pelo
> Prisma Migrate).

### Login com Google (opcional)

O botão **"Continuar com Google"** (em `/cadastrar` ele aparece como **"Cadastrar com Google"**)
só é renderizado quando as duas variáveis existem no `.env`. Sem elas o provedor nem é registrado
e o fluxo por senha continua exatamente igual:

```bash
GOOGLE_CLIENT_ID="....apps.googleusercontent.com"
GOOGLE_CLIENT_SECRET="GOCSPX-..."
```

Para gerar as credenciais:

1. <https://console.cloud.google.com/> → crie (ou escolha) um projeto.
2. **APIs e serviços → Tela de consentimento OAuth**: tipo *Externo*, nome do app e e-mail de
   suporte; escopos `openid`, `email`, `profile` (esses três não exigem verificação do Google).
   Em *Usuários de teste*, inclua os e-mails que vão testar enquanto o app estiver em teste.
3. **Credenciais → Criar credenciais → ID do cliente OAuth → Aplicativo da Web**. Em *URIs de
   redirecionamento autorizados* cadastre:
   - `http://localhost:3000/api/auth/callback/google` (dev na própria máquina)
   - `https://SEU-DOMINIO/api/auth/callback/google` (produção e túnel — o Google exige HTTPS)
4. Cole o *client id* e o *client secret* no `.env` e reinicie o `pnpm dev`.

Como funciona: o Auth.js está com sessão JWT e **sem adapter** do Prisma, então quem cria a
conta é o callback `signIn` — na primeira vez com `@handle` provisório e `emailVerified` já
preenchido (o Google validou o e-mail, então não passa por `/verificar-email`); nas seguintes
apenas reaproveita a conta. Um e-mail que já tinha conta por senha é vinculado automaticamente
(mesmo e-mail = mesma pessoa) e a senha antiga continua válida. Identidade com
`email_verified: false` é recusada.

No primeiro acesso a pessoa cai em **`/boas-vindas`** para escolher o `@` definitivo: o layout
do app barra qualquer página do site enquanto `User.handleChosenAt` estiver vazio, a
disponibilidade é checada ao vivo enquanto ela digita e o `@` não muda depois. Quem se cadastra
pelo formulário de e-mail/senha não passa por essa tela (o cadastro já grava `handleChosenAt`).
A foto do Google não é importada: `User.image` guarda data URL (≤150 KB) e o cookie de sessão
não pode carregar imagem.

Se o consentimento for cancelado ou algo falhar no meio, o Auth.js volta para
`/entrar?error=…` e a página traduz o código (`AccessDenied`, `OAuthCallback`, `Configuration`…)
numa mensagem visível, removendo o parâmetro da URL depois de exibir.

### Testar o login pelo celular (túnel)

O Google **recusa IP privado** como `redirect_uri` de um cliente *Aplicativo da Web*: abrir o app
por `http://192.168.x.x:3000` leva a `Erro 400: invalid_request` com a mensagem
`device_id and device_name are required for private IP`. Não existe configuração no Google Cloud
que libere isso — o caminho é expor o dev por um túnel HTTPS:

```bash
pnpm dev
ngrok http 3000                 # ou: ngrok http --url=<dominio-estatico>.ngrok-free.app 3000
```

O plano free do ngrok dá **um domínio estático** (<https://dashboard.ngrok.com/domains>), o que
evita reconfigurar o Google a cada sessão.

1. Cadastre no Google Cloud (client OAuth) a URI exata apontada pelo túnel:
   `https://<tunel>/api/auth/callback/google` — e `https://<tunel>` em *Origens JavaScript*.
2. No `.env`, aponte o Auth.js para o túnel enquanto estiver testando por ele:

   ```bash
   AUTH_URL="https://<tunel>"
   ```

   **Por que:** o `next dev` monta `request.url` com a origem interna (`http://localhost:3000`),
   e o Auth.js usa essa origem no `redirect_uri` — sem `AUTH_URL` o Google devolve a pessoa para
   `localhost`, que no celular não existe. Em troca, o login passa a sair sempre por essa URL
   (inclusive do desktop); remova/comente a linha para voltar ao fluxo 100% local.
3. Reinicie o `pnpm dev` (o `.env` só é lido no boot) e abra `https://<tunel>/entrar` no celular.
   Na primeira visita o ngrok mostra a tela "You are about to visit…" — clique em **Visit Site**
   (só uma vez por navegador; se ela aparecer no meio do callback, o login parece travado).
4. Fluxo esperado: "Continuar com Google" → consentimento → `/boas-vindas` → escolher o `@` →
   `/feed`. Cancelar o consentimento volta para `/entrar?error=AccessDenied` com a mensagem
   traduzida.

> `NEXT_PUBLIC_APP_URL` continua `http://localhost:3000` de propósito: ele alimenta o
> `metadataBase` e as URLs absolutas de arquivo (`lib/storage.ts`), então miniaturas/PDFs podem
> não abrir no celular durante o teste — o login e o onboarding não dependem dele.

Para o domínio próprio (`kfokar.com.br`, hoje no Registro.br sem registros em uso) o caminho é o
**Cloudflare Tunnel**: mover os nameservers para a Cloudflare (grátis) e publicar
`app.kfokar.com.br → http://localhost:3000`. Funciona com IP dinâmico e sem abrir portas no
roteador.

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
- Login social (Google) opcional: só aceita identidade com `email_verified` e amarra a conta
  pelo e-mail — o `sub` do provedor nunca é usado como id interno.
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

- **Node errado no PATH (`ERR_REQUIRE_ESM` / `magic-string`)**: o `next build` quebra em
  `src/lib/fonts.ts` com `require() of ES Module .../magic-string/dist/index.mjs not supported`
  quando o Node ativo é anterior ao 22.12 (ex.: Node 18 do sistema). O `@tailwindcss/node` 4 é
  CommonJS e faz `require("magic-string")`, que no magic-string 1.x é ESM-only; só o
  `require(esm)` do Node ≥ 22.12 resolve. Confira com `node -v` e rode `nvm use` (`.nvmrc` = 24)
  antes de `pnpm install`/`pnpm build`. O aviso `[WARN] Unsupported engine ... wanted
  {"node":">=22.12.0"}` no `pnpm install` é o sintoma inicial.
- **`[aviso] nvm use falhou` + `Node v18.x < 22.12`**: a sessão do terminal foi aberta antes do
  `nvm` ser carregado (ou o `.bashrc` está quebrado). Rode `source ~/.bashrc` ou abra um terminal
  novo. O `scripts/dev-up.sh` agora **mostra a saída do nvm** e cai sozinho no maior Node instalado
  em `~/.nvm/versions/node/`, então `raki` continua funcionando mesmo sem o nvm ativo.
- **`Cannot find native binding` (`@tailwindcss/oxide`)**: o symlink opcional
  `node_modules/.pnpm/@tailwindcss+oxide@4.3.5/node_modules/@tailwindcss/oxide-linux-x64-gnu`
  ficou apontando para uma pasta inexistente (node_modules copiado/movido ou store podado).
  Reinstale com `pnpm install --force` — `pnpm install` sozinho responde "Already up to date" e
  não conserta o link quebrado.
- **`ERR_PNPM_IGNORED_BUILDS`**: rode `pnpm approve-builds --all`. O pnpm 12 usa a chave
  `allowBuilds` em `pnpm-workspace.yaml` (já configurada).
- **`P1002` do Prisma (advisory lock)**: outro `prisma migrate dev` ficou aberto. Encerre o
  processo (`pkill -f "prisma migrate dev"`) e rode de novo.
- **`P1001: Can't reach database server at localhost:55432`**: o container não está de pé ou o
  daemon do Docker está parado (`systemctl is-active docker` → `inactive`). Rode
  `sudo systemctl enable --now docker && pnpm docker:up` e espere `docker compose ps` mostrar
  `respondeaki-db ... (healthy)`.
- **`Environment variable not found: DATABASE_URL_UNPOOLED`**: o `directUrl` do
  `schema.prisma` exige essa variável. Em dev ela é igual à `DATABASE_URL`; na Neon use a URL
  direta (sem pooler) do projeto. `pnpm db:migrate`/`db:seed`/`db:studio` falham sem ela.
- **Não chega o código de verificação**: os e-mails de dev caem no **Mailpit** —
  http://localhost:8025. Se ele estiver com `Messages: 0` e `SMTPAccepted: 0`, nada saiu do app:
  confira `SMTP_HOST`/`SMTP_PORT` no `.env` (dev = `localhost`/`1025`). O Mailpit não pede
  login, então `SMTP_USER`/`SMTP_PASS` vazios são o esperado — só o Gmail exige os dois (senha
  de app). A tela `/verificar-email` mostra "O envio de e-mail ainda não está configurado no
  site" quando falta o `SMTP_HOST`.
- **Porta ocupada no `docker compose up`**: ajuste a porta do host no `docker-compose.yml` e o
  `DATABASE_URL` correspondente.
- **Upload 403/CORS**: confira se `NEXT_PUBLIC_APP_URL` bate com a origem usada no browser; o
  bucket é criado no primeiro upload.

