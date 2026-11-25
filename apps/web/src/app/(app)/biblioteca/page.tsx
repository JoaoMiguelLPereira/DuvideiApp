import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";

import {
  DOCUMENT_TYPES,
  documentTypeLabels,
  type DocumentTypeValue,
} from "@respondeaki/core";

import { DocumentCard } from "@/components/document-card";
import { buttonClass } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/form";
import { calculo1, calculo1Total } from "@/content/calculo-1";
import { getCurrentUser } from "@/lib/session";
import { cn } from "@/lib/utils";
import { listDocuments } from "@/server/documents";

export const metadata: Metadata = { title: "Biblioteca" };

type SearchParams = Promise<{
  q?: string | string[];
  type?: string | string[];
  cursor?: string | string[];
}>;

function parseType(value: string | string[] | undefined) {
  if (typeof value !== "string") return undefined;
  return DOCUMENT_TYPES.includes(value as DocumentTypeValue)
    ? (value as DocumentTypeValue)
    : undefined;
}

export default async function BibliotecaPage({
  searchParams,
}: {
  searchParams: SearchParams;
}) {
  const user = await getCurrentUser();
  if (!user) redirect("/entrar");

  const params = await searchParams;
  const q = typeof params.q === "string" ? params.q.trim().slice(0, 80) : "";
  const type = parseType(params.type);
  const cursor = typeof params.cursor === "string" ? params.cursor : undefined;

  const page = await listDocuments(
    user.id,
    { q: q || undefined, type },
    cursor,
  );

  function filterHref(nextType?: DocumentTypeValue) {
    const search = new URLSearchParams();
    if (q) search.set("q", q);
    if (nextType) search.set("type", nextType);
    const query = search.toString();
    return query ? `/biblioteca?${query}` : "/biblioteca";
  }

  const moreHref = page.nextCursor
    ? (() => {
        const search = new URLSearchParams();
        if (q) search.set("q", q);
        if (type) search.set("type", type);
        search.set("cursor", page.nextCursor);
        return `/biblioteca?${search.toString()}`;
      })()
    : null;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-ink-900">
            Biblioteca
          </h1>
          <p className="mt-1 text-sm text-ink-500">
            Provas, resumos e listas enviados pela comunidade.
          </p>
        </div>
        <div className="flex gap-2">
          <Link
            href="/biblioteca/salvos"
            className={buttonClass("secondary", "sm")}
          >
            Meus salvos
          </Link>
          <Link href="/enviar" className={buttonClass("primary", "sm")}>
            Enviar PDF
          </Link>
        </div>
      </div>

      <Link href="/biblioteca/exercicios" className="block">
        <Card className="transition-shadow hover:shadow-md">
          <CardContent className="flex items-center gap-4">
            <span
              aria-hidden
              className="grid size-12 shrink-0 place-items-center rounded-xl bg-brand-600 text-xl font-semibold text-white"
            >
              ∫
            </span>
            <div className="min-w-0 flex-1">
              <h2 className="text-base font-semibold text-ink-900">
                Cálculo 1 resolvido
              </h2>
              <p className="text-sm text-ink-500">
                {calculo1Total} questões em {calculo1.length} temas, com
                resolução passo a passo.
              </p>
            </div>
            <span aria-hidden className="text-ink-400">
              →
            </span>
          </CardContent>
        </Card>
      </Link>

      <Card>
        <CardContent className="space-y-4">
          <form method="get" className="flex flex-col gap-3 sm:flex-row">
            <Input
              type="search"
              name="q"
              defaultValue={q}
              placeholder="Buscar por título ou descrição (ex.: cálculo, derivada)"
              aria-label="Buscar documentos"
            />
            {type ? <input type="hidden" name="type" value={type} /> : null}
            <button type="submit" className={buttonClass("secondary", "md")}>
              Buscar
            </button>
          </form>

          <div className="flex flex-wrap gap-2">
            <Link
              href={filterHref()}
              className={cn(
                "rounded-full px-3 py-1.5 text-xs font-medium transition-colors",
                !type
                  ? "bg-ink-900 text-surface"
                  : "bg-ink-100 text-ink-600 hover:bg-ink-200",
              )}
            >
              Todos
            </Link>
            {DOCUMENT_TYPES.map((value) => (
              <Link
                key={value}
                href={filterHref(value)}
                className={cn(
                  "rounded-full px-3 py-1.5 text-xs font-medium transition-colors",
                  type === value
                    ? "bg-ink-900 text-surface"
                    : "bg-ink-100 text-ink-600 hover:bg-ink-200",
                )}
              >
                {documentTypeLabels[value]}
              </Link>
            ))}
          </div>
        </CardContent>
      </Card>

      {page.documents.length === 0 ? (
        <Card>
          <CardContent className="py-14 text-center">
            <p className="text-base font-medium text-ink-800">
              Nenhum material encontrado
            </p>
            <p className="mx-auto mt-2 max-w-md text-sm text-ink-500">
              {q || type
                ? "Tente outra busca ou remova os filtros. Se você tem esse material, envie o primeiro PDF."
                : "A biblioteca ainda está vazia. Seja a primeira pessoa a compartilhar uma prova ou resumo."}
            </p>
            <Link
              href="/enviar"
              className={buttonClass("primary", "sm", "mt-5")}
            >
              Enviar meu primeiro PDF
            </Link>
          </CardContent>
        </Card>
      ) : (
        <>
          <div className="grid gap-4 sm:grid-cols-2">
            {page.documents.map((document) => (
              <DocumentCard key={document.id} document={document} />
            ))}
          </div>

          {moreHref ? (
            <div className="flex justify-center">
              <Link href={moreHref} className={buttonClass("secondary", "md")}>
                Carregar mais
              </Link>
            </div>
          ) : null}
        </>
      )}
    </div>
  );
}
