import { createHash } from "node:crypto";

import { unstable_cache } from "next/cache";
import { PDFDocument } from "pdf-lib";

import {
  dayKey,
  MAX_PDF_BYTES,
  MAX_THUMBNAIL_BYTES,
  termOf,
  type CreateDocumentInput,
  type CreateReportInput,
} from "@respondeaki/core";
import { prisma, type Prisma } from "@respondeaki/db";

import {
  copyObject,
  deleteObject,
  objectExists,
  readObject,
} from "@/lib/storage";

import { detectImageType } from "@/lib/images";

export class DocumentError extends Error {
  constructor(
    message: string,
    readonly status = 400,
  ) {
    super(message);
    this.name = "DocumentError";
  }
}

/**
 * Valida o arquivo que o browser mandou direto para o storage e cria o registro
 * em `Document`. O sha256 e o número de páginas são calculados no servidor —
 * nada que venha do cliente é confiável.
 */
export async function registerDocument(
  userId: string,
  input: CreateDocumentInput,
) {
  if (!input.fileKey.startsWith(`uploads/${userId}/`)) {
    throw new DocumentError("Arquivo não pertence a este usuário.", 403);
  }

  const head = await objectExists(input.fileKey);
  if (!head) {
    throw new DocumentError("Envio não encontrado. Tente novamente.", 404);
  }
  if (head.size === 0) {
    await deleteObject(input.fileKey);
    throw new DocumentError("O arquivo enviado está vazio.", 422);
  }
  if (head.size > MAX_PDF_BYTES) {
    await deleteObject(input.fileKey);
    throw new DocumentError("O PDF deve ter no máximo 25 MB.", 413);
  }

  const subject = await prisma.subject.findUnique({
    where: { id: input.subjectId },
    select: { id: true },
  });
  if (!subject) throw new DocumentError("Matéria inválida.", 404);

  const buffer = await readObject(input.fileKey);

  const signature = buffer.subarray(0, 5).toString("latin1");
  if (signature !== "%PDF-") {
    await deleteObject(input.fileKey);
    throw new DocumentError("O arquivo enviado não é um PDF válido.", 415);
  }

  const sha256 = createHash("sha256").update(buffer).digest("hex");

  let pageCount: number;
  try {
    const pdf = await PDFDocument.load(buffer, {
      ignoreEncryption: true,
      updateMetadata: false,
    });
    pageCount = pdf.getPageCount();
  } catch {
    await deleteObject(input.fileKey);
    throw new DocumentError(
      "Não foi possível ler o PDF (arquivo corrompido ou protegido).",
      422,
    );
  }

  const existing = await prisma.document.findUnique({
    where: { sha256_subjectId: { sha256, subjectId: input.subjectId } },
    select: { id: true, deletedAt: true },
  });

  if (existing) {
    await deleteObject(input.fileKey);
    if (existing.deletedAt) {
      // conteúdo já removido (direitos autorais etc.) não pode voltar via reenvio
      throw new DocumentError(
        "Este documento foi removido e não pode ser republicado.",
        403,
      );
    }
    throw new DocumentError(
      "Este PDF já está na biblioteca desta matéria.",
      409,
    );
  }

  // chave canônica imutável: o mesmo conteúdo nunca ocupa espaço duas vezes
  const fileKey = `documents/${input.subjectId}/${sha256}.pdf`;
  if (input.fileKey !== fileKey) {
    await copyObject(input.fileKey, fileKey);
    await deleteObject(input.fileKey);
  }

  // Thumbnail opcional gerada no browser (1ª página em webp)
  let thumbnailKey: string | null = null;
  if (input.thumbnailKey) {
    try {
      if (input.thumbnailKey.startsWith(`uploads/${userId}/`)) {
        const thumbHead = await objectExists(input.thumbnailKey);
        if (thumbHead && thumbHead.size > 0 && thumbHead.size <= MAX_THUMBNAIL_BYTES) {
          // não confia no Content-Type: só aceita se a assinatura for imagem
          const thumbBytes = await readObject(input.thumbnailKey);
          const thumbType = detectImageType(thumbBytes);
          if (thumbType) {
            thumbnailKey = `documents/${input.subjectId}/${sha256}.webp`;
            if (input.thumbnailKey !== thumbnailKey) {
              await copyObject(input.thumbnailKey, thumbnailKey, thumbType);
            }
          }
        }
      }
    } catch (error) {
      console.warn("[documents] thumbnail ignorada:", error);
    } finally {
      if (input.thumbnailKey !== thumbnailKey) {
        await deleteObject(input.thumbnailKey);
      }
    }
  }

  const data = {
    title: input.title,
    description: input.description?.trim() ? input.description.trim() : null,
    type: input.type,
    subjectId: input.subjectId,
    authorId: userId,
    fileKey,
    thumbnailKey,
    fileSize: buffer.length,
    sha256,
    pageCount,
    status: "APPROVED" as const,
  };

  const document = await prisma.document.create({ data });

  await prisma.user
    .update({
      where: { id: userId },
      data: { reputation: { increment: 5 } },
    })
    .catch(() => undefined);

  return document;
}

const documentInclude = {
  subject: { include: { course: { include: { institution: true } } } },
  author: { select: { id: true, name: true, handle: true } },
} satisfies Prisma.DocumentInclude;

export type DocumentWithRelations = Prisma.DocumentGetPayload<{
  include: typeof documentInclude;
}>;

export type DocumentFilters = {
  q?: string;
  type?: Prisma.DocumentWhereInput["type"];
  subjectId?: string;
};

export type DocumentPage = {
  documents: DocumentWithRelations[];
  nextCursor: string | null;
};

const PAGE_SIZE = 20;

function encodeCursor(document: { createdAt: Date; id: string }): string {
  return Buffer.from(
    `${document.createdAt.toISOString()}|${document.id}`,
  ).toString("base64url");
}

function decodeCursor(cursor: string): { createdAt: Date; id: string } | null {
  try {
    const [iso, id] = Buffer.from(cursor, "base64url")
      .toString("utf8")
      .split("|");
    if (!iso || !id) return null;
    const createdAt = new Date(iso);
    return Number.isNaN(createdAt.getTime()) ? null : { createdAt, id };
  } catch {
    return null;
  }
}

/**
 * VISIBILIDADE: documentos aprovados são públicos; os demais só aparecem para
 * o próprio autor (e, no futuro, para moderadores).
 */
export async function listDocuments(
  viewerId: string,
  filters: DocumentFilters = {},
  cursor?: string,
): Promise<DocumentPage> {
  const conditions: Prisma.DocumentWhereInput[] = [
    {
      deletedAt: null,
      OR: [{ status: "APPROVED" }, { authorId: viewerId }],
    },
  ];

  if (filters.type) conditions.push({ type: filters.type });
  if (filters.subjectId) conditions.push({ subjectId: filters.subjectId });

  if (filters.q) {
    conditions.push({
      OR: [
        { title: { contains: filters.q, mode: "insensitive" } },
        { description: { contains: filters.q, mode: "insensitive" } },
      ],
    });
  }

  const decoded = cursor ? decodeCursor(cursor) : null;
  if (decoded) {
    conditions.push({
      OR: [
        { createdAt: { lt: decoded.createdAt } },
        { createdAt: decoded.createdAt, id: { lt: decoded.id } },
      ],
    });
  }

  const documents = await prisma.document.findMany({
    where: { AND: conditions },
    include: documentInclude,
    orderBy: [{ createdAt: "desc" }, { id: "desc" }],
    take: PAGE_SIZE + 1,
  });

  const hasMore = documents.length > PAGE_SIZE;
  const page = hasMore ? documents.slice(0, PAGE_SIZE) : documents;
  const last = page[page.length - 1];

  return {
    documents: page,
    nextCursor: hasMore && last ? encodeCursor(last) : null,
  };
}

export async function getDocumentForViewer(
  documentId: string,
  viewerId: string,
): Promise<DocumentWithRelations | null> {
  return prisma.document.findFirst({
    where: {
      id: documentId,
      deletedAt: null,
      OR: [{ status: "APPROVED" }, { authorId: viewerId }],
    },
    include: documentInclude,
  });
}

export type ViewerFlags = { liked: boolean; saved: boolean };

export async function getViewerFlags(
  viewerId: string,
  documentId: string,
): Promise<ViewerFlags> {
  const [like, save] = await Promise.all([
    prisma.documentLike.findUnique({
      where: { userId_documentId: { userId: viewerId, documentId } },
      select: { documentId: true },
    }),
    prisma.documentSave.findUnique({
      where: { userId_documentId: { userId: viewerId, documentId } },
      select: { documentId: true },
    }),
  ]);

  return { liked: Boolean(like), saved: Boolean(save) };
}

export async function toggleDocumentLike(
  userId: string,
  documentId: string,
): Promise<{ liked: boolean; likesCount: number }> {
  const document = await prisma.document.findFirst({
    where: { id: documentId, deletedAt: null },
    select: { id: true },
  });
  if (!document) throw new DocumentError("Documento não encontrado.", 404);

  const existing = await prisma.documentLike.findUnique({
    where: { userId_documentId: { userId, documentId } },
    select: { documentId: true },
  });

  if (existing) {
    await prisma.$transaction([
      prisma.documentLike.delete({
        where: { userId_documentId: { userId, documentId } },
      }),
      prisma.document.update({
        where: { id: documentId },
        data: { likesCount: { decrement: 1 } },
      }),
    ]);
  } else {
    await prisma.$transaction([
      prisma.documentLike.create({ data: { userId, documentId } }),
      prisma.document.update({
        where: { id: documentId },
        data: { likesCount: { increment: 1 } },
      }),
    ]);
  }

  const updated = await prisma.document.findUnique({
    where: { id: documentId },
    select: { likesCount: true },
  });

  return { liked: !existing, likesCount: updated?.likesCount ?? 0 };
}

export async function toggleDocumentSave(
  userId: string,
  documentId: string,
): Promise<{ saved: boolean }> {
  const document = await prisma.document.findFirst({
    where: { id: documentId, deletedAt: null },
    select: { id: true },
  });
  if (!document) throw new DocumentError("Documento não encontrado.", 404);

  const existing = await prisma.documentSave.findUnique({
    where: { userId_documentId: { userId, documentId } },
    select: { documentId: true },
  });

  if (existing) {
    await prisma.documentSave.delete({
      where: { userId_documentId: { userId, documentId } },
    });
    return { saved: false };
  }

  await prisma.documentSave.create({ data: { userId, documentId } });
  return { saved: true };
}

export async function getDocumentFile(
  documentId: string,
  viewerId: string,
  options: { download: boolean },
) {
  const document = await getDocumentForViewer(documentId, viewerId);
  if (!document) return null;

  const buffer = await readObject(document.fileKey);

  await prisma.document
    .update({
      where: { id: document.id },
      data: options.download
        ? { downloads: { increment: 1 } }
        : { views: { increment: 1 } },
    })
    .catch(() => undefined);

  return { document, buffer };
}

export async function listSavedDocuments(
  viewerId: string,
): Promise<DocumentWithRelations[]> {
  return prisma.document.findMany({
    where: {
      deletedAt: null,
      OR: [{ status: "APPROVED" }, { authorId: viewerId }],
      saves: { some: { userId: viewerId } },
    },
    include: documentInclude,
    orderBy: { createdAt: "desc" },
  });
}

export async function reportDocument(
  reporterId: string,
  input: CreateReportInput,
) {
  const document = await prisma.document.findFirst({
    where: { id: input.targetId, deletedAt: null },
    select: { id: true },
  });
  if (!document) throw new DocumentError("Documento não encontrado.", 404);

  const existing = await prisma.report.findFirst({
    where: {
      reporterId,
      targetType: "DOCUMENT",
      targetId: input.targetId,
      status: "OPEN",
    },
    select: { id: true },
  });
  if (existing) {
    throw new DocumentError("Você já denunciou este material.", 409);
  }

  return prisma.report.create({
    data: {
      reporterId,
      targetType: "DOCUMENT",
      targetId: input.targetId,
      reason: input.reason,
      details: input.details?.trim() ? input.details.trim() : null,
      documentId: input.targetId,
    },
  });
}

export async function listOpenReports() {
  return prisma.report.findMany({
    where: { status: "OPEN" },
    include: {
      reporter: { select: { id: true, name: true, handle: true } },
      document: {
        include: {
          subject: { select: { name: true } },
          author: { select: { name: true, handle: true } },
        },
      },
    },
    orderBy: { createdAt: "asc" },
  });
}

export async function resolveReport(
  reportId: string,
  action: "resolved" | "dismissed",
) {
  const report = await prisma.report.findUnique({
    where: { id: reportId },
    select: { id: true },
  });
  if (!report) throw new DocumentError("Denúncia não encontrada.", 404);

  return prisma.report.update({
    where: { id: reportId },
    data: {
      status: action === "resolved" ? "RESOLVED" : "DISMISSED",
      resolvedAt: new Date(),
    },
  });
}

export async function moderateDocument(
  documentId: string,
  status: "APPROVED" | "REJECTED" | "REMOVED",
) {
  const document = await prisma.document.findUnique({
    where: { id: documentId },
    select: { id: true },
  });
  if (!document) throw new DocumentError("Documento não encontrado.", 404);

  return prisma.document.update({
    where: { id: documentId },
    data: {
      status,
      deletedAt: status === "REMOVED" ? new Date() : null,
    },
  });
}

export async function getDocumentThumbnail(
  documentId: string,
  viewerId: string,
) {
  const document = await getDocumentForViewer(documentId, viewerId);
  if (!document?.thumbnailKey) return null;

  const buffer = await readObject(document.thumbnailKey);
  return { document, buffer };
}

/** Tag do catálogo: quem cria matéria deve invalidá-la. */
export const CATALOG_TAG = "catalog";

// o catálogo muda pouco; 5 min cobre alterações feitas direto no banco (seed)
const CATALOG_CACHE = { tags: [CATALOG_TAG], revalidate: 300 };

const listAllSubjects = unstable_cache(
  async () =>
    prisma.subject.findMany({
      orderBy: [{ createdAt: "asc" }, { id: "asc" }],
      select: { id: true, name: true, courseId: true },
    }),
  ["all-subjects"],
  CATALOG_CACHE,
);

/**
 * Matérias para os seletores: primeiro as que o usuário puxou no período atual
 * (`mine`), depois as do curso dele e as demais.
 */
export async function listSubjectsForSelect(
  userId: string,
): Promise<{ id: string; name: string; mine: boolean }[]> {
  const [subjects, user, enrollments] = await Promise.all([
    listAllSubjects(),
    prisma.user.findUnique({
      where: { id: userId },
      select: { courseId: true },
    }),
    prisma.enrollment.findMany({
      where: { userId, term: termOf(dayKey(new Date())) },
      select: { subjectId: true },
    }),
  ]);

  const enrolled = new Set(enrollments.map((item) => item.subjectId));
  const rank = (item: { id: string; courseId: string }) =>
    enrolled.has(item.id) ? 0 : item.courseId === user?.courseId ? 1 : 2;

  return subjects
    .map((item) => ({ item, rank: rank(item) }))
    .sort((a, b) => a.rank - b.rank)
    .map(({ item }) => ({
      id: item.id,
      name: item.name,
      mine: enrolled.has(item.id),
    }));
}

/** Documentos aprovados de um autor — usado no perfil público. */
export async function listPublicDocuments(
  authorId: string,
): Promise<DocumentWithRelations[]> {
  return prisma.document.findMany({
    where: { authorId, status: "APPROVED", deletedAt: null },
    include: documentInclude,
    orderBy: { createdAt: "desc" },
    take: 12,
  });
}

/** Instituição interna que guarda matérias de quem não informou o curso. */
export const FALLBACK_INSTITUTION_SLUG = "geral";

