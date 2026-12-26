import { NextResponse } from "next/server";

import { getCurrentUser, isModerator, requireVerifiedUser } from "@/lib/session";
import { FeedError } from "@/server/feed";
import { likePost, listLikers, unlikePost } from "@/server/feed-social";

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

/** Quem curtiu a publicação. */
export async function GET(_request: Request, { params }: Params) {
  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json({ error: "Não autenticado." }, { status: 401 });
  }
  const { id } = await params;
  try {
    const result = await listLikers(id, {
      id: user.id,
      moderator: isModerator(user),
    });
    return NextResponse.json(result, { headers: { "Cache-Control": "no-store" } });
  } catch (error) {
    if (error instanceof FeedError) {
      return NextResponse.json({ error: error.message }, { status: error.status });
    }
    console.error("[api/feed/:id/like GET]", error);
    return NextResponse.json(
      { error: "Não foi possível carregar as curtidas." },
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
