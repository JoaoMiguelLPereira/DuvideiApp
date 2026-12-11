import { NextResponse } from "next/server";

import { requireVerifiedUser } from "@/lib/session";
import { DocumentError, toggleDocumentSave } from "@/server/documents";

type Params = { params: Promise<{ id: string }> };

export async function POST(_request: Request, { params }: Params) {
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
    const result = await toggleDocumentSave(user.id, id);
    return NextResponse.json(result);
  } catch (error) {
    if (error instanceof DocumentError) {
      return NextResponse.json(
        { error: error.message },
        { status: error.status },
      );
    }

    console.error("[api/documents/:id/save]", error);
    return NextResponse.json(
      { error: "Erro interno ao atualizar o salvamento." },
      { status: 500 },
    );
  }
}
