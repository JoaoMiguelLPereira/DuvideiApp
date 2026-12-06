"use server";

import { redirect } from "next/navigation";
import { headers } from "next/headers";

import { MailNotConfiguredError } from "@/lib/mailer";
import { clientIp, rateLimit } from "@/lib/rate-limit";
import { HOME_PATH } from "@/lib/routes";
import { getCurrentUser } from "@/lib/session";
import {
  sendVerificationCode,
  VerificationError,
  verifyCode,
} from "@/server/email-verification";

export type VerifyFormState = { error?: string; sent?: boolean } | null;

function messageOf(error: unknown): string {
  if (error instanceof VerificationError) return error.message;
  if (error instanceof MailNotConfiguredError) {
    return "O envio de e-mail ainda não está configurado no site. Avise quem cuida do Fokar.";
  }
  console.error("[verificar-email]", error);
  return "Não foi possível agora. Tente de novo em instantes.";
}

export async function verifyEmailAction(
  _state: VerifyFormState,
  formData: FormData,
): Promise<VerifyFormState> {
  const user = await getCurrentUser();
  if (!user) redirect("/entrar");

  // server actions não passam pelo teto de /api/* do middleware: limita aqui,
  // por conta e por IP, além do limite de 5 erros por código
  const ip = clientIp(await headers());
  const userLimit = rateLimit(`verify-code:user:${user.id}`, {
    limit: 10,
    windowMs: 10 * 60 * 1000,
  });
  const ipLimit = rateLimit(`verify-code:ip:${ip}`, {
    limit: 30,
    windowMs: 10 * 60 * 1000,
  });
  if (!userLimit.allowed || !ipLimit.allowed) {
    const wait = Math.max(userLimit.retryAfterSeconds, ipLimit.retryAfterSeconds);
    return { error: `Muitas tentativas. Tente de novo em ${wait}s.` };
  }

  try {
    await verifyCode(user.id, String(formData.get("code") ?? ""));
  } catch (error) {
    return { error: messageOf(error) };
  }

  // fora do try: o redirect do Next é uma exceção
  redirect(HOME_PATH);
}

/** Usada com useActionState, que passa o estado anterior (ignorado aqui). */
export async function resendCodeAction(): Promise<VerifyFormState> {
  const user = await getCurrentUser();
  if (!user) redirect("/entrar");

  // além do cooldown de 60s por usuário, teto por IP evita varredura em massa
  const limiter = rateLimit(`verify:${clientIp(await headers())}`, {
    limit: 5,
    windowMs: 10 * 60 * 1000,
  });
  if (!limiter.allowed) {
    return {
      error: `Muitos reenvios. Tente de novo em ${limiter.retryAfterSeconds}s.`,
    };
  }

  try {
    await sendVerificationCode(user.id);
    return { sent: true };
  } catch (error) {
    return { error: messageOf(error) };
  }
}
