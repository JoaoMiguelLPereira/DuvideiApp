import { NextResponse } from "next/server";
import { z } from "zod";

import { resolveReportSchema } from "@respondeaki/core";

import { getCurrentUser, isModerator } from "@/lib/session";
import { DocumentError, resolveReport } from "@/server/documents";

type Params = { params: Promise<{ id: string }> };

export async function PATCH(request: Request, { params }: Params) {
  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json({ error: "Não autenticado." }, { status: 401 });
  }
  if (!isModerator(user)) {
    return NextResponse.json({ error: "Sem permissão." }, { status: 403 });
  }

  const body = await request.json().catch(() => null);
  const parsed = resolveReportSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json(
      {
        error: "Ação inválida.",
        details: z.flattenError(parsed.error).fieldErrors,
      },
      { status: 422 },
    );
  }

  const { id } = await params;

  try {
    const report = await resolveReport(id, parsed.data.action);
    return NextResponse.json({ id: report.id, status: report.status });
  } catch (error) {
    if (error instanceof DocumentError) {
      return NextResponse.json(
        { error: error.message },
        { status: error.status },
      );
    }

    console.error("[api/admin/reports/:id]", error);
    return NextResponse.json(
      { error: "Erro interno." },
      { status: 500 },
    );
  }
}
