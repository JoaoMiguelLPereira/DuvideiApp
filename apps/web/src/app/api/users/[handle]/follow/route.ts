import { NextResponse } from "next/server";

import { getCurrentUser } from "@/lib/session";
import { FollowError, followUser, unfollowUser } from "@/server/follows";

type Params = { params: Promise<{ handle: string }> };

async function change(
  { params }: Params,
  action: (userId: string, handle: string) => Promise<void>,
) {
  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json({ error: "Não autenticado." }, { status: 401 });
  }

  const { handle } = await params;

  try {
    await action(user.id, handle.toLowerCase());
    return NextResponse.json({ ok: true });
  } catch (error) {
    if (error instanceof FollowError) {
      return NextResponse.json(
        { error: error.message },
        { status: error.status },
      );
    }

    console.error("[api/users/:handle/follow]", error);
    return NextResponse.json(
      { error: "Erro interno ao seguir." },
      { status: 500 },
    );
  }
}

export async function PUT(_request: Request, context: Params) {
  return change(context, followUser);
}

export async function DELETE(_request: Request, context: Params) {
  return change(context, unfollowUser);
}
