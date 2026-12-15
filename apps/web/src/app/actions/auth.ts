"use server";

import { AuthError } from "next-auth";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { z } from "zod";

import { handleSchema, loginSchema, registerSchema } from "@respondeaki/core";

import {
  LoginRateLimitedError,
  signIn,
  signOut,
  updateSession,
} from "@/lib/auth";
import { clientIp, rateLimit } from "@/lib/rate-limit";
import { HOME_PATH, safeInternalPath } from "@/lib/routes";
import { requireVerifiedUser } from "@/lib/session";
import {
  changeHandle,
  createUser,
  EmailAlreadyInUseError,
  HandleAlreadyChosenError,
  HandleCooldownError,
  HandleTakenError,
  isHandleAvailable,
  setHandle,
} from "@/server/users";

export type AuthFormState = {
  error?: string;
  fieldErrors?: Record<string, string[] | undefined>;
} | null;

/** Evita open redirect: só aceita caminhos internos. */
function safeRedirect(value: FormDataEntryValue | null): string {
  return safeInternalPath(value, HOME_PATH);
}

export async function registerAction(
  _state: AuthFormState,
  formData: FormData,
): Promise<AuthFormState> {
  // teto por IP: o cadastro é um vetor clássico de spam/força bruta de e-mail
  const limiter = rateLimit(`register:${clientIp(await headers())}`, {
    limit: 10,
    windowMs: 15 * 60 * 1000,
  });
  if (!limiter.allowed) {
    return {
      error: `Muitas tentativas de cadastro. Tente de novo em ${limiter.retryAfterSeconds}s.`,
    };
  }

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

  // signIn lança um redirect interno do Next; só trata AuthError de verdade
  try {
    await signIn("credentials", {
      email: parsed.data.email,
      password: parsed.data.password,
      redirectTo,
    });
  } catch (error) {
    if (error instanceof AuthError) {
      return {
        error: "Conta criada, mas não foi possível iniciar a sessão automaticamente. Tente entrar.",
      };
    }
    throw error;
  }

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
    if (
      error instanceof LoginRateLimitedError ||
      (error instanceof AuthError &&
        "code" in error &&
        error.code === "rate_limited")
    ) {
      return {
        error: "Muitas tentativas de login. Aguarde alguns minutos e tente de novo.",
      };
    }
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

/**
 * "Continuar com Google": o Auth.js monta a URL do consentimento e devolve um
 * redirect, então esta action nunca retorna de verdade.
 */
export async function googleSignInAction(formData: FormData): Promise<void> {
  await signIn("google", {
    redirectTo: safeRedirect(formData.get("redirectTo")),
  });
}

/**
 * Onboarding de quem entrou pelo Google: grava o @ escolhido, atualiza o cookie
 * da sessão (o cabeçalho lê o @ do token) e segue para o feed.
 */
export async function chooseHandleAction(
  _state: AuthFormState,
  formData: FormData,
): Promise<AuthFormState> {
  const auth = await requireVerifiedUser();
  if (!auth.ok) {
    redirect(auth.reason === "unverified" ? "/verificar-email" : "/entrar");
  }
  const user = auth.user;

  const limiter = rateLimit(`choose-handle:${user.id}`, {
    limit: 10,
    windowMs: 10 * 60 * 1000,
  });
  if (!limiter.allowed) {
    return {
      error: `Muitas tentativas. Tente de novo em ${limiter.retryAfterSeconds}s.`,
    };
  }

  // o formulário pode mandar maiúsculas: normaliza antes de validar
  const raw = String(formData.get("handle") ?? "")
    .trim()
    .toLowerCase();
  const parsed = handleSchema.safeParse(raw);

  if (!parsed.success) {
    const message = parsed.error.issues[0]?.message ?? "Informe um @ válido.";
    return {
      error: "Confira o @ escolhido.",
      fieldErrors: { handle: [message] },
    };
  }

  try {
    await setHandle(user.id, parsed.data);
  } catch (error) {
    if (error instanceof HandleAlreadyChosenError) {
      redirect(HOME_PATH);
    }
    if (error instanceof HandleTakenError) {
      return {
        error: "Esse @ já está em uso.",
        fieldErrors: { handle: ["Esse @ já está em uso. Tente outro."] },
      };
    }
    console.error("[escolher-usuario]", error);
    return { error: "Não foi possível salvar seu @ agora. Tente novamente." };
  }

  await updateSession({ user: { handle: parsed.data } });

  // fora do try: o redirect do Next usa exceção por dentro
  redirect(HOME_PATH);
}

export type ChangeHandleState = {
  error?: string;
  fieldErrors?: Record<string, string[] | undefined>;
  /** o @ novo, quando a troca deu certo */
  saved?: string;
} | null;

/** Troca do @ na página de editar perfil (3 meses no grátis, 7 dias no premium). */
export async function changeHandleAction(
  _state: ChangeHandleState,
  formData: FormData,
): Promise<ChangeHandleState> {
  const auth = await requireVerifiedUser();
  if (!auth.ok) {
    redirect(auth.reason === "unverified" ? "/verificar-email" : "/entrar");
  }
  const user = auth.user;

  const limiter = rateLimit(`change-handle:${user.id}`, {
    limit: 10,
    windowMs: 10 * 60 * 1000,
  });
  if (!limiter.allowed) {
    return {
      error: `Muitas tentativas. Tente de novo em ${limiter.retryAfterSeconds}s.`,
    };
  }

  const raw = String(formData.get("handle") ?? "")
    .trim()
    .toLowerCase();
  const parsed = handleSchema.safeParse(raw);
  if (!parsed.success) {
    const message = parsed.error.issues[0]?.message ?? "Informe um @ válido.";
    return { error: "Confira o @ escolhido.", fieldErrors: { handle: [message] } };
  }

  try {
    await changeHandle(user.id, parsed.data);
  } catch (error) {
    if (error instanceof HandleTakenError) {
      return {
        error: "Esse @ já está em uso.",
        fieldErrors: { handle: ["Esse @ já está em uso. Tente outro."] },
      };
    }
    if (error instanceof HandleCooldownError) {
      const when = error.availableAt.toLocaleDateString("pt-BR", {
        timeZone: "America/Sao_Paulo",
      });
      return { error: `Você só pode trocar o @ de novo a partir de ${when}.` };
    }
    console.error("[trocar-usuario]", error);
    return { error: "Não foi possível salvar seu @ agora. Tente novamente." };
  }

  await updateSession({ user: { handle: parsed.data } });
  return { saved: parsed.data };
}

/** Checagem ao vivo do onboarding ("@livre" enquanto a pessoa digita). */
export async function checkHandleAction(handle: string): Promise<boolean> {
  const limiter = rateLimit(`check-handle:${clientIp(await headers())}`, {
    limit: 60,
    windowMs: 60 * 1000,
  });
  if (!limiter.allowed) return false;

  const value = String(handle ?? "")
    .trim()
    .toLowerCase();
  const parsed = handleSchema.safeParse(value);
  if (!parsed.success) return false;
  return isHandleAvailable(parsed.data);
}
