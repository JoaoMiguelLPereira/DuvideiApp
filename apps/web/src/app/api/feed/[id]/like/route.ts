import { NextResponse } from "next/server";

import { requireVerifiedUser } from "@/lib/session";
import { FeedError } from "@/server/feed";
import { likePost, unlikePost } from "@/server/feed-social";

type Params = { params: Promise<{ id: string }> };

async function change(
  { params }: Params,
  action: (postId: string, userId: string) => Promise<void>,
) {
  const auth = await requireVerifiedUser();
  if (!auth.ok) {
    return NextResponse.json(
      {
        error:
          auth.reason === "unauthenticated"
            ? "Não autenticado."
            : "Confirme seu e-mail antes.",
      },
      { status: auth.reason === "unauthenticated" ? 401 : 403 },
    );
  }
  const user = auth.user;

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
