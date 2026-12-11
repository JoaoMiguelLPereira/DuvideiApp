import { NextResponse } from "next/server";

import { sendMessageSchema } from "@respondeaki/core";

import { rateLimit } from "@/lib/rate-limit";
import { getCurrentUser, requireVerifiedUser } from "@/lib/session";
import {
  getNewMessages,
  getThread,
  MessageError,
  sendMessage,
} from "@/server/messages";
import { publishBlockMessage } from "@/server/publish-guard";

type Params = { params: Promise<{ handle: string }> };

/** Leituras por conta: a conversa aberta confere a cada 5–20 s. */
const READS_PER_MINUTE = 60;

function failure(error: unknown) {
  if (error instanceof MessageError) {
    return NextResponse.json({ error: error.message }, { status: error.status });
  }

  console.error("[api/messages/:handle]", error);
  return NextResponse.json(
    { error: "Erro interno nas mensagens." },
    { status: 500 },
  );
}

function parseDate(value: string | null): Date | undefined {
  if (!value) return undefined;
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? undefined : date;
}

/**
 * Mensagens da conversa. `?depois=<iso>` traz só as novas e o "visto" (a
 * conferência leve da tela aberta); `?antes=<iso>` traz a página anterior.
 */
export async function GET(request: Request, { params }: Params) {
  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json({ error: "Não autenticado." }, { status: 401 });
  }

  // a tela aberta confere sozinha; o teto é por conta (fora do limite por IP
  // do middleware, que derrubaria uma turma inteira na mesma Wi-Fi)
  const limit = rateLimit(`messages:read:${user.id}`, {
    limit: READS_PER_MINUTE,
    windowMs: 60_000,
  });
  if (!limit.allowed) {
    return NextResponse.json(
      { error: "Muitas consultas seguidas. Espere um pouco." },
      {
        status: 429,
        headers: { "Retry-After": String(limit.retryAfterSeconds) },
      },
    );
  }

  const { handle } = await params;
  const search = new URL(request.url).searchParams;
  const after = parseDate(search.get("depois"));

  try {
    if (after) {
      const page = await getNewMessages(user.id, handle.toLowerCase(), after);
      return NextResponse.json(page, {
        headers: { "Cache-Control": "no-store" },
      });
    }

    const thread = await getThread(user.id, handle.toLowerCase(), {
      before: parseDate(search.get("antes")),
    });
    return NextResponse.json(thread, {
      headers: { "Cache-Control": "no-store" },
    });
  } catch (error) {
    return failure(error);
  }
}

export async function POST(request: Request, { params }: Params) {
  const auth = await requireVerifiedUser();
  if (!auth.ok) {
    return NextResponse.json(
      {
        error:
          auth.reason === "unauthenticated"
            ? "Não autenticado."
            : "Confirme seu e-mail antes de mandar mensagens.",
      },
      { status: auth.reason === "unauthenticated" ? 401 : 403 },
    );
  }
  const user = auth.user;

  const blocked = await publishBlockMessage(user.id);
  if (blocked) return NextResponse.json({ error: blocked }, { status: 403 });

  // conversa rápida passa; disparo em massa, não
  const limit = rateLimit(`messages:${user.id}`, { limit: 30, windowMs: 60_000 });
  if (!limit.allowed) {
    return NextResponse.json(
      { error: "Muitas mensagens seguidas. Espere um pouco." },
      {
        status: 429,
        headers: { "Retry-After": String(limit.retryAfterSeconds) },
      },
    );
  }

  const { handle } = await params;
  const body = await request.json().catch(() => null);
  const parsed = sendMessageSchema.safeParse(body ?? {});
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message ?? "Dados inválidos." },
      { status: 422 },
    );
  }

  try {
    const message = await sendMessage(
      user.id,
      handle.toLowerCase(),
      parsed.data,
    );
    return NextResponse.json({ message }, { status: 201 });
  } catch (error) {
    return failure(error);
  }
}
