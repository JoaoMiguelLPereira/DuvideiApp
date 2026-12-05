import { NextResponse } from "next/server";

import { rateLimit } from "@/lib/rate-limit";
import { getCurrentUser } from "@/lib/session";
import { countUnreadMessages, listConversations } from "@/server/messages";

const NO_STORE = { "Cache-Control": "no-store" };

/** Conversas de quem está logado. `?contar=1` devolve só o número de não lidas. */
export async function GET(request: Request) {
  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json({ error: "Não autenticado." }, { status: 401 });
  }

  // contador do topo e lista conferem sozinhos: teto por conta, não por IP
  // cada mensagem enviada/recebida também dispara uma conferência (evento),
  // então o teto acomoda conversa rápida; a conferência periódica é de 30 s
  const limit = rateLimit(`messages:list:${user.id}`, {
    limit: 120,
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

  try {
    const onlyCount = new URL(request.url).searchParams.has("contar");
    return NextResponse.json(
      onlyCount
        ? { unread: await countUnreadMessages(user.id) }
        : { conversations: await listConversations(user.id) },
      { headers: NO_STORE },
    );
  } catch (error) {
    console.error("[api/messages]", error);
    return NextResponse.json(
      { error: "Erro interno nas mensagens." },
      { status: 500 },
    );
  }
}
