import { NextResponse } from "next/server";

import { updateScheduleActivitySchema } from "@respondeaki/core";

import { getCurrentUser } from "@/lib/session";
import {
  ClassSlotError,
  deleteScheduleActivity,
  updateScheduleActivity,
} from "@/server/class-slots";

type Params = { params: Promise<{ id: string }> };

function errorResponse(error: unknown, message: string) {
  if (error instanceof ClassSlotError) {
    return NextResponse.json(
      { error: error.message },
      { status: error.status },
    );
  }

  console.error("[api/schedule-activities/:id]", error);
  return NextResponse.json({ error: message }, { status: 500 });
}

export async function PATCH(request: Request, { params }: Params) {
  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json({ error: "Não autenticado." }, { status: 401 });
  }

  const body = await request.json().catch(() => null);
  const parsed = updateScheduleActivitySchema.safeParse(body ?? {});

  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message ?? "Dados inválidos." },
      { status: 422 },
    );
  }

  try {
    await updateScheduleActivity(user.id, (await params).id, parsed.data);
    return NextResponse.json({ ok: true });
  } catch (error) {
    return errorResponse(error, "Erro interno ao salvar a atividade.");
  }
}

export async function DELETE(_request: Request, { params }: Params) {
  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json({ error: "Não autenticado." }, { status: 401 });
  }

  try {
    await deleteScheduleActivity(user.id, (await params).id);
    return NextResponse.json({ ok: true });
  } catch (error) {
    return errorResponse(error, "Erro interno ao apagar a atividade.");
  }
}
