import { NextResponse } from "next/server";

import { updateClassSlotSchema } from "@respondeaki/core";

import { getCurrentUser } from "@/lib/session";
import {
  ClassSlotError,
  deleteClassSlot,
  updateClassSlot,
} from "@/server/class-slots";

type Params = { params: Promise<{ id: string }> };

function errorResponse(error: unknown, message: string) {
  if (error instanceof ClassSlotError) {
    return NextResponse.json({ error: error.message }, { status: error.status });
  }

  console.error("[api/class-slots/:id]", error);
  return NextResponse.json({ error: message }, { status: 500 });
}

export async function PATCH(request: Request, { params }: Params) {
  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json({ error: "Não autenticado." }, { status: 401 });
  }

  const body = await request.json().catch(() => null);
  const parsed = updateClassSlotSchema.safeParse(body ?? {});

  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message ?? "Dados inválidos." },
      { status: 422 },
    );
  }

  try {
    await updateClassSlot(user.id, (await params).id, parsed.data);
    return NextResponse.json({ ok: true });
  } catch (error) {
    return errorResponse(error, "Erro interno ao salvar a aula.");
  }
}

export async function DELETE(_request: Request, { params }: Params) {
  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json({ error: "Não autenticado." }, { status: 401 });
  }

  try {
    await deleteClassSlot(user.id, (await params).id);
    return NextResponse.json({ ok: true });
  } catch (error) {
    return errorResponse(error, "Erro interno ao apagar a aula.");
  }
}
