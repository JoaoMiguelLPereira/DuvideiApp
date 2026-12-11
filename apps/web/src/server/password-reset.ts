import { createHash, randomBytes } from "node:crypto";

import { hash } from "bcryptjs";

import { prisma } from "@respondeaki/db";

import { APP_NAME } from "@/lib/brand";
import { sendMail } from "@/lib/mailer";

/** Validade do link de redefinição. */
const RESET_TOKEN_TTL_MS = 30 * 60 * 1000;
/** Espera mínima entre dois envios para o mesmo e-mail. */
const RESET_COOLDOWN_MS = 60 * 1000;
/** Mesmo custo do cadastro (`server/users.ts`). */
const BCRYPT_ROUNDS = 12;

export class PasswordResetError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "PasswordResetError";
  }
}

/** Só o hash do token fica no banco; o token em si só existe no e-mail. */
function hashToken(token: string): string {
  return createHash("sha256")
    .update(`${process.env.AUTH_SECRET ?? ""}:${token}`)
    .digest("hex");
}

function baseUrl(): string {
  return (process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000").replace(
    /\/$/,
    "",
  );
}

/**
 * Gera um link de redefinição e manda por e-mail. Não revela se o e-mail existe
 * ou não: contas desconhecidas simplesmente não recebem nada.
 */
export async function requestPasswordReset(email: string): Promise<void> {
  const user = await prisma.user.findUnique({
    where: { email: email.trim().toLowerCase() },
    select: { id: true, name: true, email: true },
  });
  if (!user) return;

  const existing = await prisma.passwordReset.findUnique({
    where: { userId: user.id },
    select: { createdAt: true },
  });
  if (
    existing &&
    existing.createdAt.getTime() + RESET_COOLDOWN_MS > Date.now()
  ) {
    // evita spam de e-mail para a mesma conta sem revelar se ela existe
    return;
  }

  const token = randomBytes(32).toString("base64url");
  const data = {
    tokenHash: hashToken(token),
    expiresAt: new Date(Date.now() + RESET_TOKEN_TTL_MS),
    createdAt: new Date(),
  };

  // um pedido ativo por usuário: um novo link invalida o anterior
  await prisma.passwordReset.upsert({
    where: { userId: user.id },
    create: { userId: user.id, ...data },
    update: { ...data, usedAt: null },
  });

  const firstName = user.name.split(" ")[0] || user.name;
  const link = `${baseUrl()}/redefinir-senha?token=${token}`;

  try {
    await sendMail({
      to: user.email,
      subject: `Redefina sua senha no ${APP_NAME}`,
      text: `Oi, ${firstName}!\n\nPedimos para redefinir a senha da sua conta no ${APP_NAME}. Use o link abaixo — ele vale por 30 minutos:\n\n${link}\n\nSe não foi você que pediu, é só ignorar este e-mail.`,
      html: `<div style="font-family:Arial,sans-serif;font-size:15px;color:#1f2937;max-width:420px">
  <p>Oi, ${escapeHtml(firstName)}!</p>
  <p>Pedimos para redefinir a senha da sua conta no ${APP_NAME}. Use o botão abaixo — o link vale por 30 minutos:</p>
  <p style="margin:20px 0"><a href="${link}" style="background:#2563eb;color:#ffffff;padding:12px 18px;border-radius:8px;text-decoration:none;font-weight:bold">Redefinir senha</a></p>
  <p style="color:#6b7280">Se não foi você que pediu, é só ignorar este e-mail.</p>
</div>`,
    });
  } catch (error) {
    // e-mail não saiu: descarta o pedido para não deixar link órfão válido
    await prisma.passwordReset
      .delete({ where: { userId: user.id } })
      .catch(() => undefined);
    throw error;
  }
}

/** Confere o link e troca a senha. Token de uso único. */
export async function resetPassword(
  token: string,
  newPassword: string,
): Promise<void> {
  const tokenHash = hashToken(token);
  const row = await prisma.passwordReset.findUnique({ where: { tokenHash } });

  if (!row || row.usedAt || row.expiresAt <= new Date()) {
    throw new PasswordResetError("Link inválido ou expirado. Peça um novo.");
  }

  const passwordHash = await hash(newPassword, BCRYPT_ROUNDS);

  await prisma.$transaction([
    prisma.user.update({
      where: { id: row.userId },
      // sessionEpoch++ derruba qualquer sessão antiga (jwt compara o epoch)
      data: { passwordHash, sessionEpoch: { increment: 1 } },
    }),
    prisma.passwordReset.delete({ where: { id: row.id } }),
  ]);
}

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}
