import { revalidateTag } from "next/cache";
import { NextResponse } from "next/server";

import { createSubjectSchema } from "@respondeaki/core";

import { getCurrentUser } from "@/lib/session";
import { CATALOG_TAG } from "@/server/documents";
import { createSubject } from "@/server/subjects";

export async function POST(request: Request) {
  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json({ error: "Não autenticado." }, { status: 401 });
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
