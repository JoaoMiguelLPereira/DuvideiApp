/**
 * Cria (ou atualiza) uma conta de teste no banco LOCAL, com premium ativo.
 *
 *   cd apps/web && npx tsx --env-file=../../.env scripts/dev-user.ts
 *
 * E-mail e senha vêm de DEV_USER_EMAIL / DEV_USER_PASSWORD no .env local
 * (que não vai para o git). Recusa rodar contra o banco de produção.
 */
import { hash } from "bcryptjs";

import { prisma } from "@respondeaki/db";

const PRODUCTION_DB_HOST = "ep-still-cloud-avv35kyd";

async function main() {
  const email = process.env.DEV_USER_EMAIL?.trim().toLowerCase();
  const password = process.env.DEV_USER_PASSWORD;
  if (!email || !password) {
    throw new Error("Defina DEV_USER_EMAIL e DEV_USER_PASSWORD no .env");
  }
  if ((process.env.DATABASE_URL ?? "").includes(PRODUCTION_DB_HOST)) {
    throw new Error("DATABASE_URL aponta para produção: abortado.");
  }

  const passwordHash = await hash(password, 12);
  const now = new Date();
  const premiumUntil = new Date(now.getTime() + 365 * 24 * 60 * 60 * 1000);

  const user = await prisma.user.upsert({
    where: { email },
    create: {
      email,
      name: "Conta Teste",
      handle: "conta_teste",
      handleChosenAt: now,
      emailVerified: now,
      passwordHash,
      premiumUntil,
    },
    update: {
      passwordHash,
      emailVerified: now,
      premiumUntil,
      sessionEpoch: { increment: 1 },
    },
    select: { id: true, email: true, handle: true },
  });

  console.log(`Conta local pronta: ${user.email} (@${user.handle})`);
  await prisma.$disconnect();
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
