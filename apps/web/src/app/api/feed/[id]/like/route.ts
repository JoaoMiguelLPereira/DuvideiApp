import { NextResponse } from "next/server";

import { getCurrentUser } from "@/lib/session";
import { FeedError } from "@/server/feed";
import { likePost, unlikePost } from "@/server/feed-social";

type Params = { params: Promise<{ id: string }> };

async function change(
  { params }: Params,
  action: (postId: string, userId: string) => Promise<void>,
) {
  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json({ error: "Não autenticado." }, { status: 401 });
  }

  const { id } = await params;

  try {
    await action(id, user.id);
    return NextResponse.json({ ok: true });
  } catch (error) {
    if (error instanceof FeedError) {
      return NextResponse.json(
        { error: error.message },
        { status: error.status },
      );
    }

    console.error("[api/feed/:id/like]", error);
    return NextResponse.json(
      { error: "Erro interno ao curtir." },
      { status: 500 },
    );
  }
}

export async function PUT(_request: Request, context: Params) {
  return change(context, likePost);
}

export async function DELETE(_request: Request, context: Params) {
  return change(context, unlikePost);
}
