import { NextResponse } from "next/server";

import { createClassSlotsSchema } from "@respondeaki/core";

import { getCurrentUser } from "@/lib/session";
import { ClassSlotError, createClassSlots } from "@/server/class-slots";

export async function POST(request: Request) {
  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json({ error: "Não autenticado." }, { status: 401 });
  }

  const body = await request.json().catch(() => null);
  const parsed = createClassSlotsSchema.safeParse(body ?? {});

  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message ?? "Dados inválidos." },
      { status: 422 },
    );
  }

  try {
    await createClassSlots(user.id, parsed.data);
    return NextResponse.json({ ok: true }, { status: 201 });
  } catch (error) {
    if (error instanceof ClassSlotError) {
      return NextResponse.json(
        { error: error.message },
        { status: error.status },
      );
    }

    console.error("[api/class-slots]", error);
    return NextResponse.json(
      { error: "Erro interno ao salvar a aula." },
      { status: 500 },
    );
  }
}
