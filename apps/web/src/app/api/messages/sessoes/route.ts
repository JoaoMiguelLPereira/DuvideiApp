import { NextResponse } from "next/server";

import { getCurrentUser } from "@/lib/session";
import { listShareableSessions } from "@/server/messages";

/** Sessões concluídas de quem está logado, para compartilhar numa conversa. */
export async function GET() {
  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json({ error: "Não autenticado." }, { status: 401 });
  }

  try {
    return NextResponse.json(
      { sessions: await listShareableSessions(user.id) },
      { headers: { "Cache-Control": "no-store" } },
    );
  } catch (error) {
    console.error("[api/messages/sessoes]", error);
    return NextResponse.json(
      { error: "Erro interno ao listar as sessões." },
      { status: 500 },
    );
  }
}
