import { revalidateTag } from "next/cache";
import { NextResponse } from "next/server";

import { createSubjectSchema } from "@respondeaki/core";

import { rateLimit } from "@/lib/rate-limit";
import { requireVerifiedUser } from "@/lib/session";
import { CATALOG_TAG } from "@/server/documents";
import { createSubject } from "@/server/subjects";

export async function POST(request: Request) {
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

  const limiter = rateLimit(`subjects:${user.id}`, {
    limit: 10,
    windowMs: 10 * 60_000,
  });
  if (!limiter.allowed) {
    return NextResponse.json(
      { error: `Calma! Tente de novo em ${limiter.retryAfterSeconds}s.` },
      { status: 429, headers: { "Retry-After": String(limiter.retryAfterSeconds) } },
    );
  }

  const body = await request.json().catch(() => null);
  const parsed = createSubjectSchema.safeParse(body ?? {});

  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message ?? "Dados inválidos." },
      { status: 422 },
    );
  }

  try {
    const subject = await createSubject(user.id, parsed.data);
    revalidateTag(CATALOG_TAG);
    return NextResponse.json(subject, { status: 201 });
  } catch (error) {
    console.error("[api/subjects]", error);
    return NextResponse.json(
      { error: "Erro interno ao adicionar a matéria." },
      { status: 500 },
    );
  }
}
