import { NextResponse } from "next/server";

import { getCurrentUser } from "@/lib/session";
import { countUnreadMessages, listConversations } from "@/server/messages";

const NO_STORE = { "Cache-Control": "no-store" };

/** Conversas de quem está logado. `?contar=1` devolve só o número de não lidas. */
export async function GET(request: Request) {
  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json({ error: "Não autenticado." }, { status: 401 });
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
