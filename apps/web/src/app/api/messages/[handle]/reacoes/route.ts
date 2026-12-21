import { NextResponse } from "next/server";

import { reactMessageSchema } from "@respondeaki/core";

import { rateLimit } from "@/lib/rate-limit";
import { getCurrentUser } from "@/lib/session";
import { MessageError, reactToMessage } from "@/server/messages";

type Params = { params: Promise<{ handle: string }> };

/** Reage a uma mensagem da conversa (ou tira a reação, com `emoji: null`). */
export async function PUT(request: Request, { params }: Params) {
  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json({ error: "Não autenticado." }, { status: 401 });
  }

  const limit = rateLimit(`messages:react:${user.id}`, {
    limit: 60,
    windowMs: 60_000,
  });
  if (!limit.allowed) {
    return NextResponse.json(
      { error: "Muitas reações seguidas. Espere um pouco." },
      {
        status: 429,
        headers: { "Retry-After": String(limit.retryAfterSeconds) },
      },
    );
  }

  const body = await request.json().catch(() => null);
  const parsed = reactMessageSchema.safeParse(body ?? {});
  if (!parsed.success) {
    return NextResponse.json({ error: "Reação inválida." }, { status: 422 });
  }

  const { handle } = await params;
  try {
    const reactions = await reactToMessage(
      user.id,
      handle.toLowerCase(),
      parsed.data.messageId,
      parsed.data.emoji,
    );
    return NextResponse.json({ reactions });
  } catch (error) {
    if (error instanceof MessageError) {
      return NextResponse.json(
        { error: error.message },
        { status: error.status },
      );
    }
    console.error("[api/messages/:handle/reacoes]", error);
    return NextResponse.json(
      { error: "Não foi possível reagir agora." },
      { status: 500 },
    );
  }
}
