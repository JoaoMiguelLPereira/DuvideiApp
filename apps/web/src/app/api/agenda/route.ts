import { NextResponse } from "next/server";

import { createAgendaItemSchema } from "@respondeaki/core";

import { getCurrentUser } from "@/lib/session";
import { AgendaError, createAgendaItem } from "@/server/agenda";

export async function POST(request: Request) {
  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json({ error: "Não autenticado." }, { status: 401 });
  }

  const body = await request.json().catch(() => null);
  const parsed = createAgendaItemSchema.safeParse(body ?? {});

  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message ?? "Dados inválidos." },
      { status: 422 },
    );
  }

  try {
    const item = await createAgendaItem(user.id, parsed.data);
    return NextResponse.json(item, { status: 201 });
  } catch (error) {
    if (error instanceof AgendaError) {
      return NextResponse.json(
        { error: error.message },
        { status: error.status },
      );
    }

    console.error("[api/agenda]", error);
    return NextResponse.json(
      { error: "Erro interno ao salvar na agenda." },
      { status: 500 },
    );
  }
}
