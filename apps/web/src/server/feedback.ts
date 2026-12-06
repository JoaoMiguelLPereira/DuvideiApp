import type { FeedbackInput } from "@respondeaki/core";
import { prisma } from "@respondeaki/db";

export async function createFeedback(userId: string, input: FeedbackInput) {
  await prisma.feedback.create({
    data: {
      userId,
      rating: input.rating,
      category: input.category,
      message: input.message,
      page: input.page || null,
    },
    select: { id: true },
  });
}

export type FeedbackEntry = {
  id: string;
  rating: number;
  category: string;
  message: string;
  page: string | null;
  createdAt: string;
  resolved: boolean;
  user: { name: string; handle: string };
};

/** Para a moderação: as mais novas primeiro, as resolvidas no fim. */
export async function listFeedback(): Promise<{ items: FeedbackEntry[]; average: number | null; total: number }> {
  const [rows, stats] = await Promise.all([
    prisma.feedback.findMany({
      orderBy: [{ resolvedAt: { sort: "desc", nulls: "first" } }, { createdAt: "desc" }],
      take: 200,
      select: {
        id: true,
        rating: true,
        category: true,
        message: true,
        page: true,
        createdAt: true,
        resolvedAt: true,
        user: { select: { name: true, handle: true } },
      },
    }),
    prisma.feedback.aggregate({ _avg: { rating: true }, _count: true }),
  ]);
  return {
    total: stats._count,
    average: stats._avg.rating,
    items: rows.map(({ resolvedAt, createdAt, ...row }) => ({
      ...row,
      createdAt: createdAt.toISOString(),
      resolved: resolvedAt !== null,
    })),
  };
}

export async function setFeedbackResolved(id: string, resolved: boolean) {
  await prisma.feedback.updateMany({
    where: { id },
    data: { resolvedAt: resolved ? new Date() : null },
  });
}
