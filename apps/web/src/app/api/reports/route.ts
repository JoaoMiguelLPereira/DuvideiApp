import { NextResponse } from "next/server";
import { z } from "zod";

import { createReportSchema } from "@respondeaki/core";

import { requireVerifiedUser } from "@/lib/session";
import { DocumentError, reportDocument } from "@/server/documents";

export async function POST(request: Request) {
  const auth = await requireVerifiedUser();
  if (!auth.ok) {
    return NextResponse.json(
      {
        error:
          auth.reason === "unauthenticated"
            ? "Não autenticado."
            : "Confirme seu e-mail antes de denunciar.",
      },
      { status: auth.reason === "unauthenticated" ? 401 : 403 },
    );
  }
  const user = auth.user;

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
