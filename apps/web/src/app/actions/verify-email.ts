"use server";

import { redirect } from "next/navigation";

import { MailNotConfiguredError } from "@/lib/mailer";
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

  try {
    await sendVerificationCode(user.id);
    return { sent: true };
  } catch (error) {
    return { error: messageOf(error) };
  }
}
