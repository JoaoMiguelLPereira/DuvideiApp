import { NextResponse } from "next/server";

import { getCurrentUser } from "@/lib/session";
import { DocumentError, toggleDocumentLike } from "@/server/documents";

type Params = { params: Promise<{ id: string }> };

export async function POST(_request: Request, { params }: Params) {
  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json({ error: "Não autenticado." }, { status: 401 });
  }

  const { id } = await params;

  try {
    const result = await toggleDocumentLike(user.id, id);
    return NextResponse.json(result);
  } catch (error) {
    if (error instanceof DocumentError) {
      return NextResponse.json(
        { error: error.message },
        { status: error.status },
      );
    }

    console.error("[api/documents/:id/like]", error);
    return NextResponse.json(
      { error: "Erro interno ao atualizar a curtida." },
      { status: 500 },
    );
  }
}
