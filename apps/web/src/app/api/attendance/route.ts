import { NextResponse } from "next/server";

import { classAttendanceSchema, dayKey } from "@respondeaki/core";

import { getCurrentUser } from "@/lib/session";
import { AttendanceError, setAttendance } from "@/server/attendance";

/** Marca se foi ou faltou à aula de uma matéria num dia. */
export async function PUT(request: Request) {
  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json({ error: "Não autenticado." }, { status: 401 });
  }

  const body = await request.json().catch(() => null);
  const parsed = classAttendanceSchema.safeParse(body ?? {});
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message ?? "Dados inválidos." },
      { status: 422 },
    );
  }

  try {
    await setAttendance(user.id, parsed.data, dayKey(new Date()));
    return NextResponse.json({ ok: true });
  } catch (error) {
    if (error instanceof AttendanceError) {
      return NextResponse.json(
        { error: error.message },
        { status: error.status },
      );
    }
    console.error("[api/attendance]", error);
    return NextResponse.json(
      { error: "Erro interno ao salvar a presença." },
      { status: 500 },
    );
  }
}
