import { NextResponse } from "next/server";

import { getCurrentUser, isAdmin, type SessionUser } from "@/lib/session";
import { AdminError } from "@/server/admin";

/** Só administradores passam; os outros recebem 401/403. */
export async function requireAdmin(): Promise<
  { ok: true; user: SessionUser } | { ok: false; response: NextResponse }
> {
  const user = await getCurrentUser();
  if (!user) {
    return { ok: false, response: NextResponse.json({ error: "Não autenticado." }, { status: 401 }) };
  }
  if (!isAdmin(user)) {
    return { ok: false, response: NextResponse.json({ error: "Sem permissão." }, { status: 403 }) };
  }
  return { ok: true, user };
}

export function adminErrorResponse(scope: string, error: unknown) {
  if (error instanceof AdminError) {
    return NextResponse.json({ error: error.message }, { status: error.status });
  }
  console.error(`[${scope}]`, error);
  return NextResponse.json({ error: "Erro interno." }, { status: 500 });
}
