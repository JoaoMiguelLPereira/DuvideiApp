import { NextResponse } from "next/server";

import { inviteReplySchema } from "@respondeaki/core";

import { requireVerifiedUser } from "@/lib/session";
import { MessageError, replyToInvite } from "@/server/messages";

type Params = { params: Promise<{ handle: string; id: string }> };

/** Aceita ou recusa um convite para estudar. Corpo: `{ accept: boolean }`. */
export async function POST(request: Request, { params }: Params) {
  const auth = await requireVerifiedUser();
  if (!auth.ok) {
    return NextResponse.json(
      {
        error:
          auth.reason === "unauthenticated"
            ? "Não autenticado."
            : "Confirme seu e-mail antes de responder.",
      },
      { status: auth.reason === "unauthenticated" ? 401 : 403 },
    );
  }

  const { handle, id } = await params;
  const body = await request.json().catch(() => null);
  const parsed = inviteReplySchema.safeParse(body ?? {});
  if (!parsed.success) {
    return NextResponse.json({ error: "Dados inválidos." }, { status: 422 });
  }

  try {
    const result = await replyToInvite(
      auth.user.id,
      handle.toLowerCase(),
      id,
      parsed.data.accept,
    );
    return NextResponse.json(result, { status: 201 });
  } catch (error) {
    if (error instanceof MessageError) {
      return NextResponse.json({ error: error.message }, { status: error.status });
    }
    console.error("[api/messages/:handle/convites/:id]", error);
    return NextResponse.json(
      { error: "Erro interno ao responder o convite." },
      { status: 500 },
    );
  }
}
