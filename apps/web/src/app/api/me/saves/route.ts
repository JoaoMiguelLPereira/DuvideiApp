import { NextResponse } from "next/server";

import { getCurrentUser } from "@/lib/session";
import { listSavedDocuments } from "@/server/documents";

/** Materiais salvos pelo usuário ("minha biblioteca"). */
export async function GET() {
  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json({ error: "Não autenticado." }, { status: 401 });
  }

  const documents = await listSavedDocuments(user.id);
  return NextResponse.json({ documents });
}
