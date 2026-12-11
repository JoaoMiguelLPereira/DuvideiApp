import { NextResponse } from "next/server";
import { z } from "zod";

import { DOCUMENT_TYPES, type DocumentTypeValue, createDocumentSchema } from "@respondeaki/core";

import { requireVerifiedUser } from "@/lib/session";
import {
  DocumentError,
  listDocuments,
  registerDocument,
} from "@/server/documents";
import { publishBlockMessage } from "@/server/publish-guard";

export async function GET(request: Request) {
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

  const params = new URL(request.url).searchParams;
  const typeParam = params.get("type");
  const type = DOCUMENT_TYPES.includes(typeParam as DocumentTypeValue)
    ? (typeParam as DocumentTypeValue)
    : undefined;

  const cursor = params.get("cursor") || undefined;
  const page = await listDocuments(
    user.id,
    {
      q: params.get("q")?.trim() || undefined,
      subjectId: params.get("subjectId") || undefined,
      type,
    },
    cursor,
  );

  return NextResponse.json(page);
}

/**
 * Passo 2 do upload: confere o arquivo no storage, calcula sha256/páginas e
 * cria o registro do documento.
 */
export async function POST(request: Request) {
  const auth = await requireVerifiedUser();
  if (!auth.ok) {
    return NextResponse.json(
      {
        error:
          auth.reason === "unauthenticated"
            ? "Não autenticado."
            : "Confirme seu e-mail antes de publicar.",
      },
      { status: auth.reason === "unauthenticated" ? 401 : 403 },
    );
  }
  const user = auth.user;

  const blocked = await publishBlockMessage(user.id);
  if (blocked) return NextResponse.json({ error: blocked }, { status: 403 });

  const body = await request.json().catch(() => null);
  const parsed = createDocumentSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json(
      {
        error: "Dados inválidos.",
        details: z.flattenError(parsed.error).fieldErrors,
      },
      { status: 422 },
    );
  }

  try {
    const document = await registerDocument(user.id, parsed.data);
    return NextResponse.json(
      {
        id: document.id,
        title: document.title,
        pageCount: document.pageCount,
      },
      { status: 201 },
    );
  } catch (error) {
    if (error instanceof DocumentError) {
      return NextResponse.json(
        { error: error.message },
        { status: error.status },
      );
    }

    console.error("[api/documents]", error);
    return NextResponse.json(
      { error: "Erro interno ao salvar o documento." },
      { status: 500 },
    );
  }
}
