# Imagem de produção do Fokar (Cloud Run). Build a partir da raiz do monorepo:
#   docker build -f apps/web/Dockerfile \
#     --build-arg NEXT_PUBLIC_APP_URL=https://kfokar.com.br \
#     --build-arg S3_ENDPOINT=https://storage.googleapis.com .
# As duas variáveis entram no build: NEXT_PUBLIC_* vai para o JS do browser e
# S3_ENDPOINT para a CSP (upload direto ao storage).

FROM node:24-slim AS base
# Prisma precisa do OpenSSL do sistema
RUN apt-get update \
  && apt-get install -y --no-install-recommends openssl ca-certificates \
  && rm -rf /var/lib/apt/lists/*
WORKDIR /app

FROM base AS build
RUN npm install -g pnpm@12.21.0
COPY . .
RUN pnpm install --frozen-lockfile

ARG NEXT_PUBLIC_APP_URL
ARG S3_ENDPOINT
ENV NEXT_PUBLIC_APP_URL=$NEXT_PUBLIC_APP_URL \
    S3_ENDPOINT=$S3_ENDPOINT \
    NEXT_TELEMETRY_DISABLED=1
RUN cd apps/web && pnpm build

FROM base AS run
ENV NODE_ENV=production \
    NEXT_TELEMETRY_DISABLED=1 \
    HOSTNAME=0.0.0.0 \
    PORT=8080
# saída standalone: server.js + só as dependências que o app usa
COPY --from=build --chown=node:node /app/apps/web/.next/standalone ./
COPY --from=build --chown=node:node /app/apps/web/.next/static ./apps/web/.next/static
COPY --from=build --chown=node:node /app/apps/web/public ./apps/web/public
USER node
EXPOSE 8080
CMD ["node", "apps/web/server.js"]
