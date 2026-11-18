import { NextResponse } from "next/server";
import { z } from "zod";

import { goalSchema } from "@respondeaki/core";

import { getCurrentUser } from "@/lib/session";
import { getGoals, StudyError, upsertGoal } from "@/server/study";

export async function GET() {
  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json({ error: "Não autenticado." }, { status: 401 });
  }

  const goals = await getGoals(user.id);
  return NextResponse.json({ goals });
}

export async function PUT(request: Request) {
  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json({ error: "Não autenticado." }, { status: 401 });
  }

  const body = await request.json().catch(() => null);
  const parsed = goalSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json(
      {
        error: "Meta inválida.",
        details: z.flattenError(parsed.error).fieldErrors,
      },
      { status: 422 },
    );
  }

  try {
    const goal = await upsertGoal(user.id, parsed.data);
    return NextResponse.json(goal);
  } catch (error) {
    if (error instanceof StudyError) {
      return NextResponse.json(
        { error: error.message },
        { status: error.status },
      );
    }

    console.error("[api/goals]", error);
    return NextResponse.json(
      { error: "Erro interno ao salvar a meta." },
      { status: 500 },
    );
  }
}
