import { NextResponse } from "next/server";
import { z } from "zod";

import { createReportSchema } from "@respondeaki/core";

import { getCurrentUser } from "@/lib/session";
import { DocumentError, reportDocument } from "@/server/documents";

export async function POST(request: Request) {
  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json({ error: "Não autenticado." }, { status: 401 });
  }

  const body = await request.json().catch(() => null);
  const parsed = createReportSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json(
      {
        error: "Denúncia inválida.",
        details: z.flattenError(parsed.error).fieldErrors,
      },
      { status: 422 },
    );
  }

  try {
    const report = await reportDocument(user.id, parsed.data);
    return NextResponse.json(
      { id: report.id, status: report.status },
      { status: 201 },
    );
  } catch (error) {
    if (error instanceof DocumentError) {
      return NextResponse.json(
        { error: error.message },
        { status: error.status },
      );
    }

    console.error("[api/reports]", error);
    return NextResponse.json(
      { error: "Erro interno ao registrar a denúncia." },
      { status: 500 },
    );
  }
}
