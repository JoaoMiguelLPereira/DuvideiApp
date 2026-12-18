import Link from "next/link";

import { documentTypeLabels } from "@respondeaki/core";

import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { formatDate, formatFileSize } from "@/lib/utils";
import type { DocumentWithRelations } from "@/server/documents";

export function DocumentCard({
  document,
}: {
  document: DocumentWithRelations;
}) {
  return (
    <Card className="overflow-hidden transition-shadow hover:shadow-md">
      {document.hasThumbnail ? (
        <Link href={`/biblioteca/${document.id}`} prefetch={false} className="block">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={`/api/documents/${document.id}/thumbnail`}
            alt={`Capa de ${document.title}`}
            className="h-40 w-full bg-ink-100 object-cover object-top"
            loading="lazy"
          />
        </Link>
      ) : null}

      <CardContent className="flex h-full flex-col">
        <div className="flex flex-wrap items-center gap-2">
          <Badge variant="brand">{documentTypeLabels[document.type]}</Badge>
          <Badge>{document.subject.name}</Badge>
          {document.status !== "APPROVED" ? (
            <Badge variant="warning">em análise</Badge>
          ) : null}
        </div>

        <h2 className="mt-3 text-base font-semibold leading-snug text-ink-900">
          <Link
            href={`/biblioteca/${document.id}`}
            prefetch={false}
            className="hover:text-link-700"
          >
            {document.title}
          </Link>
        </h2>
        <p className="mt-1 text-xs text-ink-400">
          {document.subject.course.name} ·{" "}
          {document.subject.course.institution.name}
        </p>

        {document.description ? (
          <p className="mt-3 line-clamp-2 text-sm text-ink-500">
            {document.description}
          </p>
        ) : null}

        <div className="mt-auto flex flex-wrap items-center gap-x-4 gap-y-1 pt-4 text-xs text-ink-400">
          <span>{document.author.name}</span>
          <span>@{document.author.handle}</span>
          <span>{formatDate(document.createdAt)}</span>
          <span>
            {document.pageCount ?? "?"} págs · {formatFileSize(document.fileSize)}
          </span>
          <span>{document.downloads} downloads</span>
          <span>❤ {document.likesCount}</span>
        </div>
      </CardContent>
    </Card>
  );
}
