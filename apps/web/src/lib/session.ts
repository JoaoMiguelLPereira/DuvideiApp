import { cache } from "react";

import { auth } from "./auth";

import { isEmailVerified } from "@/server/email-verification";

export type SessionUser = {
  id: string;
  name: string;
  email: string;
  handle: string;
  role: "USER" | "MODERATOR" | "ADMIN";
};

/**
 * Uma leitura da sessão por renderização: layout, metadata e página chamam,
 * mas o `auth()` (e a consulta do callback `jwt`) roda uma vez só.
 */
export const getCurrentUser = cache(
  async function getCurrentUser(): Promise<SessionUser | null> {
    let session;
    try {
      session = await auth();
    } catch {
      return null;
    }
    if (!session?.user?.id) return null;

    return {
      id: session.user.id,
      name: session.user.name ?? "",
      email: session.user.email ?? "",
      handle: session.user.handle,
      role: session.user.role,
    };
  },
);

export function isModerator(user: Pick<SessionUser, "role"> | null): boolean {
  return user?.role === "MODERATOR" || user?.role === "ADMIN";
}

export function isAdmin(user: Pick<SessionUser, "role"> | null): boolean {
  return user?.role === "ADMIN";
}

export type VerifiedUserResult =
  | { ok: true; user: SessionUser }
  | { ok: false; reason: "unauthenticated" | "unverified" };

/**
 * Como `getCurrentUser`, mas também exige e-mail confirmado. A checagem de
 * e-mail vive só na UI (`(app)/layout.tsx`); sem isto, uma conta não verificada
 * consegue chamar as rotas de API de publicação direto com o cookie.
 */
export async function requireVerifiedUser(): Promise<VerifiedUserResult> {
  const user = await getCurrentUser();
  if (!user) return { ok: false, reason: "unauthenticated" };
  if (!(await isEmailVerified(user.id)))
    return { ok: false, reason: "unverified" };
  return { ok: true, user };
}
