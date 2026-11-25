import { NextResponse } from "next/server";
import { z } from "zod";

import { studySessionActionSchema } from "@respondeaki/core";

import { getCurrentUser } from "@/lib/session";
import {
  applyStudySessionAction,
  deleteStudySession,
  StudyError,
} from "@/server/study";

type Params = { params: Promise<{ id: string }> };

export async function PATCH(request: Request, { params }: Params) {
  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json({ error: "Não autenticado." }, { status: 401 });
  }

  const body = await request.json().catch(() => null);
  const parsed = studySessionActionSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json(
      {
        error: "Ação inválida.",
        details: z.flattenError(parsed.error).fieldErrors,
      },
      { status: 422 },
    );
  }

  const { id } = await params;

  try {
    const session = await applyStudySessionAction(user.id, id, parsed.data);
    return NextResponse.json(session);
  } catch (error) {
    if (error instanceof StudyError) {
      return NextResponse.json(
        { error: error.message },
        { status: error.status },
      );
    }

    console.error("[api/study-sessions/:id]", error);
    return NextResponse.json(
      { error: "Erro interno ao atualizar a sessão." },
      { status: 500 },
    );
  }
}

/** `?publicacao=1` aceita apagar também a publicação do feed. */
export async function DELETE(request: Request, { params }: Params) {
  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json({ error: "Não autenticado." }, { status: 401 });
  }

  const { id } = await params;
  const withPost =
    new URL(request.url).searchParams.get("publicacao") === "1";

  try {
    await deleteStudySession(user.id, id, { withPost });
    return NextResponse.json({ ok: true });
  } catch (error) {
    if (error instanceof StudyError) {
      return NextResponse.json(
        { error: error.message },
        { status: error.status },
      );
    }

    console.error("[api/study-sessions/:id]", error);
    return NextResponse.json(
      { error: "Erro interno ao apagar a sessão." },
      { status: 500 },
    );
  }
}
