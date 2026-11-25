"use server";

import { AuthError } from "next-auth";
import { z } from "zod";

import { loginSchema, registerSchema } from "@respondeaki/core";

import { signIn, signOut } from "@/lib/auth";
import { HOME_PATH } from "@/lib/routes";
import { createUser, EmailAlreadyInUseError } from "@/server/users";

export type AuthFormState = {
  error?: string;
  fieldErrors?: Record<string, string[] | undefined>;
} | null;

/** Evita open redirect: só aceita caminhos internos. */
function safeRedirect(value: FormDataEntryValue | null): string {
  if (typeof value !== "string") return HOME_PATH;
  if (!value.startsWith("/") || value.startsWith("//")) return HOME_PATH;
  return value;
}

export async function registerAction(
  _state: AuthFormState,
  formData: FormData,
): Promise<AuthFormState> {
  const parsed = registerSchema.safeParse({
    name: formData.get("name"),
    email: formData.get("email"),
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
    await createUser(parsed.data);
  } catch (error) {
    if (error instanceof EmailAlreadyInUseError) {
      return { error: "Este e-mail já está cadastrado. Faça login." };
    }
    console.error("[register]", error);
    return { error: "Não foi possível criar sua conta agora. Tente novamente." };
  }

  const redirectTo = safeRedirect(formData.get("redirectTo"));

  // signIn lança um redirect interno do Next; por isso fica fora do try/catch
  await signIn("credentials", {
    email: parsed.data.email,
    password: parsed.data.password,
    redirectTo,
  });

  return null;
}

export async function loginAction(
  _state: AuthFormState,
  formData: FormData,
): Promise<AuthFormState> {
  const parsed = loginSchema.safeParse({
    email: formData.get("email"),
    password: formData.get("password"),
  });

  if (!parsed.success) {
    return { error: "Informe um e-mail e uma senha válidos." };
  }

  const redirectTo = safeRedirect(formData.get("redirectTo"));

  try {
    await signIn("credentials", {
      email: parsed.data.email,
      password: parsed.data.password,
      redirectTo,
    });
  } catch (error) {
    if (error instanceof AuthError) {
      return {
        error:
          error.type === "CredentialsSignin"
            ? "E-mail ou senha incorretos."
            : "Não foi possível entrar. Tente novamente.",
      };
    }
    throw error;
  }

  return null;
}

export async function logoutAction(): Promise<void> {
  await signOut({ redirectTo: "/" });
}
