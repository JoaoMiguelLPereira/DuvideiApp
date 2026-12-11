import { NextResponse } from "next/server";
import type { z } from "zod";

import { rateLimit } from "@/lib/rate-limit";
import { requireVerifiedUser, type SessionUser } from "@/lib/session";
import { publishBlockMessage } from "@/server/publish-guard";

/** Erro com status HTTP: a mensagem vai direto para quem usa o site. */
export class HttpError extends Error {
  constructor(
    message: string,
    readonly status = 400,
  ) {
    super(message);
    this.name = "HttpError";
  }
}

type Options<T> = {
  /** valida o corpo JSON; sem schema, o corpo é ignorado */
  schema?: z.ZodType<T>;
  /** nome curto para o log de erro */
  scope: string;
  /** limite por usuário: { limit, windowMs } */
  limit?: { limit: number; windowMs: number };
  /** a rota publica algo visível a outras pessoas: barra contas silenciadas ou restritas */
  publishes?: boolean;
};

/**
 * Casca comum das rotas novas: exige conta verificada, aplica o limite de
 * taxa, valida o corpo e transforma `HttpError` em resposta JSON.
 */
export async function apiRoute<T>(
  request: Request,
  options: Options<T>,
  run: (user: SessionUser, body: T) => Promise<unknown>,
): Promise<NextResponse> {
  const auth = await requireVerifiedUser();
  if (!auth.ok) {
    return NextResponse.json(
      { error: auth.reason === "unverified" ? "Confirme seu e-mail antes." : "Não autenticado." },
      { status: auth.reason === "unverified" ? 403 : 401 },
    );
  }

  if (options.limit) {
    const result = rateLimit(`${options.scope}:${auth.user.id}`, options.limit);
    if (!result.allowed) {
      return NextResponse.json(
        { error: `Calma! Tente de novo em ${result.retryAfterSeconds}s.` },
        { status: 429, headers: { "Retry-After": String(result.retryAfterSeconds) } },
      );
    }
  }

  if (options.publishes) {
    const blocked = await publishBlockMessage(auth.user.id);
    if (blocked) return NextResponse.json({ error: blocked }, { status: 403 });
  }

  let body = undefined as T;
  if (options.schema) {
    const raw = await request.json().catch(() => null);
    const parsed = options.schema.safeParse(raw ?? {});
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message ?? "Dados inválidos." },
        { status: 422 },
      );
    }
    body = parsed.data;
  }

  try {
    const result = await run(auth.user, body);
    return NextResponse.json(result ?? { ok: true });
  } catch (error) {
    if (error instanceof HttpError) {
      return NextResponse.json({ error: error.message }, { status: error.status });
    }
    console.error(`[api/${options.scope}]`, error);
    return NextResponse.json({ error: "Erro interno. Tente de novo." }, { status: 500 });
  }
}
