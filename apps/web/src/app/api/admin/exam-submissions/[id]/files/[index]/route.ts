import { NextResponse } from "next/server";

import { adminErrorResponse, requireAdmin } from "@/server/admin-route";
import { examFileUrl } from "@/server/exam-submissions";

type Params = { params: Promise<{ id: string; index: string }> };

/** Abre um arquivo do envio (URL assinada de poucos minutos). Só administradores. */
export async function GET(_request: Request, { params }: Params) {
  const auth = await requireAdmin();
  if (!auth.ok) return auth.response;
  const { id, index } = await params;
  const position = Number(index);
  if (!Number.isInteger(position) || position < 0) {
    return NextResponse.json({ error: "Arquivo inválido." }, { status: 400 });
  }
  try {
    return NextResponse.redirect(await examFileUrl(id, position));
  } catch (error) {
    return adminErrorResponse("api/admin/exam-submissions/files", error);
  }
}
