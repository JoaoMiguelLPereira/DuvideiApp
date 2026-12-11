import { NextResponse } from "next/server";

import { createReportSchema } from "@respondeaki/core";

import { HttpError } from "@/lib/api-route";
import { rateLimit } from "@/lib/rate-limit";
import { requireVerifiedUser } from "@/lib/session";
import { DocumentError } from "@/server/documents";
import { createReport, findUserIdByHandle } from "@/server/reports";

/**
 * Denuncia um material, uma conta, uma publicação ou um comentário. Para
 * conta, a página /denunciar manda o @ em `handle` em vez do id.
 */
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

  const limit = rateLimit(`reports:${user.id}`, { limit: 20, windowMs: 60 * 60_000 });
  if (!limit.allowed) {
    return NextResponse.json(
      { error: `Muitas denúncias seguidas. Tente de novo em ${limit.retryAfterSeconds}s.` },
      { status: 429, headers: { "Retry-After": String(limit.retryAfterSeconds) } },
    );
  }

  const body = ((await request.json().catch(() => null)) ?? {}) as Record<string, unknown>;
  if (body.targetType === "USER" && !body.targetId && typeof body.handle === "string") {
    const id = await findUserIdByHandle(body.handle);
    if (!id) {
      return NextResponse.json({ error: "Não achamos ninguém com esse @." }, { status: 404 });
    }
    body.targetId = id;
  }

  const parsed = createReportSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message ?? "Denúncia inválida." },
      { status: 422 },
    );
  }

  try {
    const report = await createReport(user.id, parsed.data);
    return NextResponse.json({ id: report.id, status: report.status }, { status: 201 });
  } catch (error) {
    if (error instanceof DocumentError || error instanceof HttpError) {
      return NextResponse.json({ error: error.message }, { status: error.status });
    }
    console.error("[api/reports]", error);
    return NextResponse.json({ error: "Erro interno ao registrar a denúncia." }, { status: 500 });
  }
}
