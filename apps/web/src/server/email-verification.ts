import { createHash, randomInt, timingSafeEqual } from "node:crypto";

import { cache } from "react";

import { prisma } from "@respondeaki/db";

import { APP_NAME } from "@/lib/brand";
import { sendMail } from "@/lib/mailer";

/** Validade do código. */
const CODE_TTL_MS = 15 * 60 * 1000;
/** Espera mínima entre dois envios para a mesma pessoa. */
export const RESEND_COOLDOWN_MS = 60 * 1000;
/** Erros permitidos antes de precisar pedir outro código. */
const MAX_ATTEMPTS = 5;

export class VerificationError extends Error {}

/** Só o hash fica no banco; o código em si só existe no e-mail. */
function hashCode(userId: string, code: string): string {
  return createHash("sha256")
    .update(`${process.env.AUTH_SECRET ?? ""}:${userId}:${code}`)
    .digest("hex");
}

/** Uma consulta por página, mesmo chamada várias vezes. */
export const isEmailVerified = cache(async function isEmailVerified(
  userId: string,
): Promise<boolean> {
  const user = await prisma.user.findUnique({
    where: { id: userId },
    select: { emailVerified: true },
  });
  return Boolean(user?.emailVerified);
});

/** Quando o último código foi enviado e se ainda vale. */
export async function getCodeStatus(
  userId: string,
): Promise<{ sentAt: Date; valid: boolean } | null> {
  const code = await prisma.emailCode.findUnique({
    where: { userId },
    select: { sentAt: true, expiresAt: true, attempts: true },
  });
  if (!code) return null;
  return {
    sentAt: code.sentAt,
    valid: code.expiresAt > new Date() && code.attempts < MAX_ATTEMPTS,
  };
}

/** Gera um código novo (o anterior deixa de valer) e manda por e-mail. */
export async function sendVerificationCode(userId: string): Promise<void> {
  const user = await prisma.user.findUnique({
    where: { id: userId },
    select: { email: true, name: true, emailVerified: true },
  });
  if (!user) throw new VerificationError("Conta não encontrada.");
  if (user.emailVerified) return;

  const last = await prisma.emailCode.findUnique({
    where: { userId },
    select: { sentAt: true },
  });
  const wait = last ? last.sentAt.getTime() + RESEND_COOLDOWN_MS - Date.now() : 0;
  if (wait > 0) {
    throw new VerificationError(
      `Espere ${Math.ceil(wait / 1000)} segundos para pedir outro código.`,
    );
  }

  const code = String(randomInt(0, 1_000_000)).padStart(6, "0");
  const data = {
    codeHash: hashCode(userId, code),
    expiresAt: new Date(Date.now() + CODE_TTL_MS),
    attempts: 0,
    sentAt: new Date(),
  };
  await prisma.emailCode.upsert({
    where: { userId },
    create: { userId, ...data },
    update: data,
  });

  const firstName = user.name.split(" ")[0] || user.name;
  try {
    await sendMail({
      to: user.email,
      subject: `${code} é o seu código do ${APP_NAME}`,
      text: `Oi, ${firstName}!\n\nSeu código para confirmar o e-mail no ${APP_NAME} é: ${code}\n\nEle vale por 15 minutos. Se não foi você que criou a conta, é só ignorar este e-mail.`,
      html: `<div style="font-family:Arial,sans-serif;font-size:15px;color:#1f2937;max-width:420px">
  <p>Oi, ${escapeHtml(firstName)}!</p>
  <p>Seu código para confirmar o e-mail no ${APP_NAME} é:</p>
  <p style="font-size:32px;font-weight:bold;letter-spacing:6px;margin:16px 0">${code}</p>
  <p style="color:#6b7280">Ele vale por 15 minutos. Se não foi você que criou a conta, é só ignorar este e-mail.</p>
</div>`,
    });
  } catch (error) {
    // o e-mail não saiu: descarta o código para não prender a pessoa no
    // cooldown de 60s sem nunca ter recebido os 6 dígitos
    await prisma.emailCode.delete({ where: { userId } }).catch(() => {});
    throw error;
  }
}

/** Confere o código; se certo, marca o e-mail como confirmado. */
export async function verifyCode(userId: string, typed: string): Promise<void> {
  const code = typed.replace(/\D/g, "");
  if (code.length !== 6) {
    throw new VerificationError("O código tem 6 números.");
  }

  // A tentativa é gasta ANTES de comparar, numa operação só no banco: com
  // ler-comparar-incrementar, pedidos simultâneos liam o mesmo `attempts` e
  // furavam o limite de 5 (força bruta do código em paralelo).
  const { count } = await prisma.emailCode.updateMany({
    where: { userId, attempts: { lt: MAX_ATTEMPTS }, expiresAt: { gt: new Date() } },
    data: { attempts: { increment: 1 } },
  });
  const saved = await prisma.emailCode.findUnique({ where: { userId } });
  if (!saved || saved.expiresAt <= new Date()) {
    throw new VerificationError("Este código expirou. Peça um novo.");
  }
  if (count === 0) {
    throw new VerificationError("Muitas tentativas erradas. Peça um novo código.");
  }

  const expected = Buffer.from(saved.codeHash, "hex");
  const received = Buffer.from(hashCode(userId, code), "hex");
  if (!timingSafeEqual(expected, received)) {
    // `attempts` já inclui esta tentativa
    const left = MAX_ATTEMPTS - saved.attempts;
    throw new VerificationError(
      left > 0
        ? `Código errado. Você tem mais ${left} ${left === 1 ? "tentativa" : "tentativas"}.`
        : "Código errado. Peça um novo código.",
    );
  }

  await prisma.$transaction([
    prisma.user.update({
      where: { id: userId },
      data: { emailVerified: new Date() },
    }),
    prisma.emailCode.delete({ where: { userId } }),
  ]);
}

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}
