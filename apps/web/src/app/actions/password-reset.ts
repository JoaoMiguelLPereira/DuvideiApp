"use server";

import { headers } from "next/headers";
import { z } from "zod";

import {
  requestPasswordResetSchema,
  resetPasswordSchema,
} from "@respondeaki/core";

import { MailNotConfiguredError } from "@/lib/mailer";
import { clientIp, rateLimit } from "@/lib/rate-limit";
import {
  PasswordResetError,
  requestPasswordReset,
  resetPassword,
} from "@/server/password-reset";

export type PasswordResetFormState = {
  ok?: boolean;
  error?: string;
  fieldErrors?: Record<string, string[] | undefined>;
} | null;

export async function requestPasswordResetAction(
  _state: PasswordResetFormState,
  formData: FormData,
): Promise<PasswordResetFormState> {
  const parsed = requestPasswordResetSchema.safeParse({
    email: formData.get("email"),
  });
  if (!parsed.success) {
    return {
      error: "Confira o e-mail informado.",
      fieldErrors: z.flattenError(parsed.error).fieldErrors,
    };
  }

  const limiter = rateLimit(`forgot:${clientIp(await headers())}`, {
    limit: 5,
    windowMs: 10 * 60 * 1000,
  });
  if (!limiter.allowed) {
    return {
      error: `Muitas solicitações. Tente de novo em ${limiter.retryAfterSeconds}s.`,
    };
  }

  try {
    await requestPasswordReset(parsed.data.email);
  } catch (error) {
    if (error instanceof MailNotConfiguredError) {
      return {
        error:
          "O envio de e-mail ainda não está configurado no site. Avise quem cuida do Fokar.",
      };
    }
    console.error("[esqueci-senha]", error);
    return { error: "Não foi possível enviar agora. Tente de novo em instantes." };
  }

  // mesma mensagem exista ou não a conta, para não revelar e-mails cadastrados
  return { ok: true };
}

export async function resetPasswordAction(
  _state: PasswordResetFormState,
  formData: FormData,
): Promise<PasswordResetFormState> {
  const parsed = resetPasswordSchema.safeParse({
    token: formData.get("token"),
    password: formData.get("password"),
  });
  if (!parsed.success) {
    return {
      error: "Confira os campos destacados.",
      fieldErrors: z.flattenError(parsed.error).fieldErrors,
    };
  }

  const confirmation = formData.get("confirmPassword");
  if (confirmation !== parsed.data.password) {
    return {
      error: "As senhas não conferem.",
      fieldErrors: { confirmPassword: ["As senhas não conferem."] },
    };
  }

  try {
    await resetPassword(parsed.data.token, parsed.data.password);
  } catch (error) {
    if (error instanceof PasswordResetError) {
      return { error: error.message };
    }
    console.error("[redefinir-senha]", error);
    return { error: "Não foi possível redefinir agora. Tente de novo." };
  }

  return { ok: true };
}
