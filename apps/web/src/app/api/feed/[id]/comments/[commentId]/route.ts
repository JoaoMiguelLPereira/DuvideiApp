import { NextResponse } from "next/server";

import { getCurrentUser, isModerator } from "@/lib/session";
import { FeedError } from "@/server/feed";
import { deleteComment } from "@/server/feed-social";

type Params = { params: Promise<{ id: string; commentId: string }> };

export async function DELETE(_request: Request, { params }: Params) {
  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json({ error: "Não autenticado." }, { status: 401 });
  }

  const { id, commentId } = await params;

  try {
    await deleteComment(id, commentId, {
      id: user.id,
      moderator: isModerator(user),
    });
    return NextResponse.json({ ok: true });
  } catch (error) {
    if (error instanceof FeedError) {
      return NextResponse.json(
        { error: error.message },
        { status: error.status },
      );
    }

    console.error("[api/feed/:id/comments/:commentId]", error);
    return NextResponse.json(
      { error: "Erro interno ao apagar." },
      { status: 500 },
    );
  }
}
