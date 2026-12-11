import { NextResponse } from "next/server";

import { requireVerifiedUser } from "@/lib/session";
import { FollowError, followUser, unfollowUser } from "@/server/follows";

type Params = { params: Promise<{ handle: string }> };

async function change(
  { params }: Params,
  action: (userId: string, handle: string) => Promise<void>,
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
