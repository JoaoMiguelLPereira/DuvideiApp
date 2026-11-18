import { NextResponse } from "next/server";
import { z } from "zod";

import { createStudySessionSchema } from "@respondeaki/core";
import { prisma } from "@respondeaki/db";

import { getCurrentUser } from "@/lib/session";
import {
  getStudyOverview,
  startStudySession,
  StudyError,
} from "@/server/study";

async function timeZoneOf(userId: string) {
  const profile = await prisma.user.findUnique({
    where: { id: userId },
    select: { timezone: true },
  });

  return profile?.timezone ?? "America/Sao_Paulo";
}

export async function GET() {
  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json({ error: "Não autenticado." }, { status: 401 });
  }

  const overview = await getStudyOverview(user.id, await timeZoneOf(user.id));

  return NextResponse.json(overview);
}

export async function POST(request: Request) {
  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json({ error: "Não autenticado." }, { status: 401 });
  }

  const body = await request.json().catch(() => null);
  const parsed = createStudySessionSchema.safeParse(body ?? {});

  if (!parsed.success) {
    return NextResponse.json(
      {
        error: "Dados inválidos.",
        details: z.flattenError(parsed.error).fieldErrors,
      },
      { status: 422 },
    );
  }

  try {
    const session = await startStudySession(user.id, parsed.data);
    return NextResponse.json(session, { status: 201 });
  } catch (error) {
    if (error instanceof StudyError) {
      return NextResponse.json(
        { error: error.message },
        { status: error.status },
      );
    }

    console.error("[api/study-sessions]", error);
    return NextResponse.json(
      { error: "Erro interno ao iniciar a sessão." },
      { status: 500 },
    );
  }
}
