import { NextResponse } from "next/server";

import { createFeedCommentSchema } from "@respondeaki/core";

import { getCurrentUser, isModerator, requireVerifiedUser } from "@/lib/session";
import { FeedError } from "@/server/feed";
import { createComment, listComments } from "@/server/feed-social";
import { publishBlockMessage } from "@/server/publish-guard";

type Params = { params: Promise<{ id: string }> };

function failure(error: unknown) {
  if (error instanceof FeedError) {
    return NextResponse.json({ error: error.message }, { status: error.status });
  }

  console.error("[api/feed/:id/comments]", error);
  return NextResponse.json(
    { error: "Erro interno nos comentários." },
    { status: 500 },
  );
}

export async function GET(_request: Request, { params }: Params) {
  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json({ error: "Não autenticado." }, { status: 401 });
  }

  const { id } = await params;

  try {
    const comments = await listComments(id, {
      id: user.id,
      moderator: isModerator(user),
    });
    return NextResponse.json(
      { comments },
      { headers: { "Cache-Control": "no-store" } },
    );
  } catch (error) {
    return failure(error);
  }
}

/** Devolve a lista já atualizada, para a tela não precisar de outra ida. */
export async function POST(request: Request, { params }: Params) {
  const auth = await requireVerifiedUser();
  if (!auth.ok) {
    return NextResponse.json(
      {
        error:
          auth.reason === "unauthenticated"
            ? "Não autenticado."
            : "Confirme seu e-mail antes de comentar.",
      },
      { status: auth.reason === "unauthenticated" ? 401 : 403 },
    );
  }
  const user = auth.user;

  const blocked = await publishBlockMessage(user.id);
  if (blocked) return NextResponse.json({ error: blocked }, { status: 403 });

  const { id } = await params;
  const body = await request.json().catch(() => null);
  const parsed = createFeedCommentSchema.safeParse(body ?? {});

  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message ?? "Dados inválidos." },
      { status: 422 },
    );
  }

  try {
    await createComment(id, user.id, parsed.data.text, parsed.data.parentId);
    const comments = await listComments(id, {
      id: user.id,
      moderator: isModerator(user),
    });
    return NextResponse.json({ comments }, { status: 201 });
  } catch (error) {
    return failure(error);
  }
}
