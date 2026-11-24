import { NextResponse } from "next/server";

import { enrollmentSchema, type EnrollmentInput } from "@respondeaki/core";

import { getCurrentUser } from "@/lib/session";
import {
  addEnrollment,
  EnrollmentError,
  removeEnrollment,
} from "@/server/enrollments";

async function handle(
  request: Request,
  action: (userId: string, input: EnrollmentInput) => Promise<void>,
  status: number,
) {
  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json({ error: "Não autenticado." }, { status: 401 });
  }

  const body = await request.json().catch(() => null);
  const parsed = enrollmentSchema.safeParse(body ?? {});

  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message ?? "Dados inválidos." },
      { status: 422 },
    );
  }

  try {
    await action(user.id, parsed.data);
    return NextResponse.json({ ok: true }, { status });
  } catch (error) {
    if (error instanceof EnrollmentError) {
      return NextResponse.json(
        { error: error.message },
        { status: error.status },
      );
    }

    console.error("[api/enrollments]", error);
    return NextResponse.json(
      { error: "Erro interno ao salvar as matérias." },
      { status: 500 },
    );
  }
}

export async function POST(request: Request) {
  return handle(request, addEnrollment, 201);
}

export async function DELETE(request: Request) {
  return handle(request, removeEnrollment, 200);
}
