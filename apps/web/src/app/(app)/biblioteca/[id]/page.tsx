import type { Metadata } from "next";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";

import { documentTypeLabels } from "@respondeaki/core";

import { DeleteDocumentButton } from "@/components/delete-document-button";
import { DocumentActions } from "@/components/document-actions";
import { PdfViewer } from "@/components/pdf-viewer";
import { ReportButton } from "@/components/report-button";
import { Badge } from "@/components/ui/badge";
import { buttonClass } from "@/components/ui/button";
import { getCurrentUser } from "@/lib/session";
import { formatDate, formatFileSize } from "@/lib/utils";
import { getDocumentForViewer, getViewerFlags } from "@/server/documents";

type Params = Promise<{ id: string }>;

export async function generateMetadata({
  params,
}: {
  params: Params;
}): Promise<Metadata> {
  const { id } = await params;
  const user = await getCurrentUser();
  if (!user) return { title: "Documento" };

  const document = await getDocumentForViewer(id, user.id);
  return { title: document?.title ?? "Documento" };
}

export default async function DocumentPage({ params }: { params: Params }) {
  const user = await getCurrentUser();
  if (!user) redirect("/entrar");

  const { id } = await params;
  const document = await getDocumentForViewer(id, user.id);
  if (!document) notFound();

  const flags = await getViewerFlags(user.id, document.id);

  return (
    <div className="space-y-5">
      <div>
        <Link
          href="/biblioteca"
          className="text-sm font-medium text-ink-500 hover:text-ink-800"
        >
          ← Voltar para a biblioteca
        </Link>
      </div>

      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="brand">{documentTypeLabels[document.type]}</Badge>
            <Badge>{document.subject.name}</Badge>
            {document.status !== "APPROVED" ? (
              <Badge variant="warning">em análise</Badge>
            ) : null}
          </div>
          <h1 className="mt-3 text-2xl font-semibold tracking-tight text-ink-900">
            {document.title}
          </h1>
          <p className="mt-1 text-sm text-ink-500">
            {document.subject.course.name} ·{" "}
            {document.subject.course.institution.name}
          </p>
          {document.description ? (
            <p className="mt-3 max-w-3xl text-sm leading-relaxed text-ink-600">
              {document.description}
            </p>
          ) : null}
          <p className="mt-3 text-xs text-ink-400">
            Enviado por {document.author.name} (@{document.author.handle}) em{" "}
            {formatDate(document.createdAt)} · {document.pageCount ?? "?"} págs
            · {formatFileSize(document.fileSize)} · {document.views} visualizações
            · {document.downloads} downloads
          </p>
        </div>

        <div className="flex w-full flex-col items-stretch gap-3 sm:w-auto">
          <DocumentActions
            documentId={document.id}
            initialLiked={flags.liked}
            initialSaved={flags.saved}
            initialLikes={document.likesCount}
          />
          <a
            href={`/api/documents/${document.id}/file?download=1`}
            className={buttonClass("primary", "md")}
          >
            Baixar PDF
          </a>
          {document.author.id === user.id ? (
            <DeleteDocumentButton
              documentId={document.id}
              title={document.title}
              redirectTo="/biblioteca/meus"
            />
          ) : null}
        </div>
      </div>

      <PdfViewer documentId={document.id} title={document.title} />

      <div>
        <ReportButton targetType="DOCUMENT" targetId={document.id} />
      </div>
    </div>
  );
}
