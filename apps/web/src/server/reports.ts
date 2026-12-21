import {
  reportReasonLabels,
  type CreateReportInput,
  type ReportReasonValue,
  type ReportTargetValue,
} from "@respondeaki/core";
import { prisma } from "@respondeaki/db";

import { HttpError } from "@/lib/api-route";
import { reportDocument } from "@/server/documents";

/**
 * Registra uma denúncia de material, conta, publicação ou comentário do feed.
 * Confere se o alvo existe, recusa denunciar a si mesmo e não repete uma
 * denúncia aberta da mesma pessoa sobre o mesmo alvo.
 */
export async function createReport(reporterId: string, input: CreateReportInput) {
  if (input.targetType === "DOCUMENT") {
    return reportDocument(reporterId, input);
  }

  const ownerId = await targetOwner(input.targetType, input.targetId);
  if (!ownerId) throw new HttpError(notFoundMessage[input.targetType], 404);
  if (ownerId === reporterId) {
    throw new HttpError("Você não pode denunciar a si mesmo.", 422);
  }

  const existing = await prisma.report.findFirst({
    where: {
      reporterId,
      targetType: input.targetType,
      targetId: input.targetId,
      status: "OPEN",
    },
    select: { id: true },
  });
  if (existing) throw new HttpError("Você já denunciou isto. A moderação vai analisar.", 409);

  const report = await prisma.report.create({
    data: {
      reporterId,
      targetType: input.targetType,
      targetId: input.targetId,
      reason: input.reason,
      details: input.details?.trim() ? input.details.trim() : null,
    },
    select: { id: true, status: true },
  });

  if (input.targetType === "FEED_POST") await hideIfManyReports(input.targetId);
  return report;
}

/** Com tantas pessoas diferentes denunciando, a publicação some até a revisão. */
export const AUTO_HIDE_REPORTS = 3;

async function hideIfManyReports(postId: string) {
  const reporters = await prisma.report.findMany({
    where: { targetType: "FEED_POST", targetId: postId, status: "OPEN", reporterId: { not: null } },
    distinct: ["reporterId"],
    select: { reporterId: true },
  });
  if (reporters.length < AUTO_HIDE_REPORTS) return;

  await prisma.feedPost.updateMany({
    where: { id: postId, hiddenAt: null },
    data: { hiddenAt: new Date(), hiddenReason: `${reporters.length} denúncias` },
  });
}

const notFoundMessage: Record<Exclude<ReportTargetValue, "DOCUMENT">, string> = {
  USER: "Conta não encontrada.",
  FEED_POST: "Publicação não encontrada.",
  FEED_COMMENT: "Comentário não encontrado.",
};

/** Dono do alvo denunciado, ou null se ele não existe. */
async function targetOwner(type: Exclude<ReportTargetValue, "DOCUMENT">, id: string) {
  if (type === "USER") {
    const user = await prisma.user.findUnique({ where: { id }, select: { id: true } });
    return user?.id ?? null;
  }
  if (type === "FEED_POST") {
    const post = await prisma.feedPost.findUnique({ where: { id }, select: { authorId: true } });
    return post?.authorId ?? null;
  }
  const comment = await prisma.feedComment.findUnique({ where: { id }, select: { authorId: true } });
  return comment?.authorId ?? null;
}

/** Resolve "@fulano" (ou o link do perfil) para o id da conta. */
export async function findUserIdByHandle(raw: string): Promise<string | null> {
  const handle = raw
    .trim()
    .replace(/^https?:\/\/[^/]+\/u\//i, "")
    .replace(/^@/, "")
    .replace(/[/?#].*$/, "")
    .toLowerCase();
  if (!handle) return null;
  const user = await prisma.user.findUnique({ where: { handle }, select: { id: true } });
  return user?.id ?? null;
}

// ---------------------------------------------------------------------------
// Fila da moderação
// ---------------------------------------------------------------------------

type Person = { id: string; name: string; handle: string };

export type ReportQueueItem = {
  id: string;
  targetType: ReportTargetValue;
  reason: string;
  details: string | null;
  createdAt: string;
  /** null: aberta pela moderação automática */
  reporter: { name: string; handle: string } | null;
  /** quantas denúncias abertas o mesmo alvo tem */
  sameTarget: number;
  document: {
    id: string;
    title: string;
    status: string;
    subject: string;
    author: string;
  } | null;
  post: {
    id: string;
    text: string | null;
    hasPhoto: boolean;
    hidden: boolean;
    hiddenReason: string | null;
    author: Person;
  } | null;
  comment: { id: string; postId: string; text: string; author: Person } | null;
  user: (Person & { role: string }) | null;
};

const person = { select: { id: true, name: true, handle: true } } as const;

/** "AUTOMATIC" é o motivo das denúncias abertas pela moderação automática. */
function reasonLabel(reason: string): string {
  if (reason === "AUTOMATIC") return "Moderação automática";
  return reportReasonLabels[reason as ReportReasonValue] ?? reason;
}

/** Denúncias abertas, mais antigas primeiro, com o alvo de cada uma já carregado. */
export async function listReportQueue(): Promise<ReportQueueItem[]> {
  const reports = await prisma.report.findMany({
    where: { status: "OPEN" },
    orderBy: { createdAt: "asc" },
    take: 200,
    select: {
      id: true,
      targetType: true,
      targetId: true,
      reason: true,
      details: true,
      createdAt: true,
      reporter: { select: { name: true, handle: true } },
      document: {
        select: {
          id: true,
          title: true,
          status: true,
          subject: { select: { name: true } },
          author: { select: { name: true } },
        },
      },
    },
  });

  const ids = (type: string) =>
    [...new Set(reports.filter((r) => r.targetType === type).map((r) => r.targetId))];

  const [posts, comments, users] = await Promise.all([
    prisma.feedPost.findMany({
      where: { id: { in: ids("FEED_POST") } },
      select: {
        id: true,
        text: true,
        hiddenAt: true,
        hiddenReason: true,
        photo: { select: { postId: true } },
        author: person,
      },
    }),
    prisma.feedComment.findMany({
      where: { id: { in: ids("FEED_COMMENT") } },
      select: { id: true, postId: true, text: true, author: person },
    }),
    prisma.user.findMany({
      where: { id: { in: ids("USER") } },
      select: { id: true, name: true, handle: true, role: true },
    }),
  ]);
  const postById = new Map(posts.map((p) => [p.id, p]));
  const commentById = new Map(comments.map((c) => [c.id, c]));
  const userById = new Map(users.map((u) => [u.id, u]));

  const counts = new Map<string, number>();
  for (const r of reports) {
    const key = `${r.targetType}:${r.targetId}`;
    counts.set(key, (counts.get(key) ?? 0) + 1);
  }

  return reports
    .filter((r) => r.targetType in { DOCUMENT: 1, USER: 1, FEED_POST: 1, FEED_COMMENT: 1 })
    .map((r) => {
      const post = r.targetType === "FEED_POST" ? postById.get(r.targetId) : undefined;
      const comment = r.targetType === "FEED_COMMENT" ? commentById.get(r.targetId) : undefined;
      const user = r.targetType === "USER" ? userById.get(r.targetId) : undefined;
      return {
        id: r.id,
        targetType: r.targetType as ReportTargetValue,
        reason: reasonLabel(r.reason),
        details: r.details,
        createdAt: r.createdAt.toISOString(),
        reporter: r.reporter,
        sameTarget: counts.get(`${r.targetType}:${r.targetId}`) ?? 1,
        document: r.document
          ? {
              id: r.document.id,
              title: r.document.title,
              status: r.document.status,
              subject: r.document.subject?.name ?? "—",
              author: r.document.author?.name ?? "—",
            }
          : null,
        post: post
          ? {
              id: post.id,
              text: post.text,
              hasPhoto: Boolean(post.photo),
              hidden: post.hiddenAt !== null,
              hiddenReason: post.hiddenReason,
              author: post.author,
            }
          : null,
        comment: comment ?? null,
        user: user ?? null,
      };
    });
}

// ---------------------------------------------------------------------------
// Denúncias da própria pessoa
// ---------------------------------------------------------------------------

export type MyReport = {
  id: string;
  targetType: ReportTargetValue;
  reason: string;
  status: "OPEN" | "REVIEWING" | "RESOLVED" | "DISMISSED";
  createdAt: string;
};

/** As últimas denúncias feitas pela pessoa e em que pé estão (sem expor o alvo). */
export async function listMyReports(reporterId: string): Promise<MyReport[]> {
  const rows = await prisma.report.findMany({
    where: { reporterId },
    orderBy: { createdAt: "desc" },
    take: 20,
    select: { id: true, targetType: true, reason: true, status: true, createdAt: true },
  });
  return rows.map((row) => ({
    id: row.id,
    targetType: row.targetType as ReportTargetValue,
    reason: reasonLabel(row.reason),
    status: row.status,
    createdAt: row.createdAt.toISOString(),
  }));
}
