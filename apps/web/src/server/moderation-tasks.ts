import { prisma } from "@respondeaki/db";

import { HttpError } from "@/lib/api-route";

export type ModerationTaskEntry = {
  id: string;
  title: string;
  notes: string | null;
  createdAt: string;
  createdBy: string | null;
  doneAt: string | null;
  doneBy: string | null;
};

/** Pendências da equipe: as abertas primeiro (mais antigas no topo), depois as resolvidas. */
export async function listModerationTasks(): Promise<ModerationTaskEntry[]> {
  const rows = await prisma.moderationTask.findMany({
    orderBy: [{ doneAt: { sort: "desc", nulls: "first" } }, { createdAt: "asc" }],
    take: 200,
    select: {
      id: true,
      title: true,
      notes: true,
      createdAt: true,
      doneAt: true,
      createdBy: { select: { handle: true } },
      doneBy: { select: { handle: true } },
    },
  });
  return rows.map((row) => ({
    id: row.id,
    title: row.title,
    notes: row.notes,
    createdAt: row.createdAt.toISOString(),
    createdBy: row.createdBy?.handle ?? null,
    doneAt: row.doneAt?.toISOString() ?? null,
    doneBy: row.doneBy?.handle ?? null,
  }));
}

export async function countOpenModerationTasks(): Promise<number> {
  return prisma.moderationTask.count({ where: { doneAt: null } });
}

export async function createModerationTask(
  userId: string,
  input: { title: string; notes?: string | null },
) {
  const task = await prisma.moderationTask.create({
    data: { title: input.title, notes: input.notes || null, createdById: userId },
    select: { id: true },
  });
  return task;
}

export async function setModerationTaskDone(id: string, userId: string, done: boolean) {
  const result = await prisma.moderationTask.updateMany({
    where: { id },
    data: done ? { doneAt: new Date(), doneById: userId } : { doneAt: null, doneById: null },
  });
  if (result.count === 0) throw new HttpError("Pendência não encontrada.", 404);
}

export async function deleteModerationTask(id: string) {
  const result = await prisma.moderationTask.deleteMany({ where: { id } });
  if (result.count === 0) throw new HttpError("Pendência não encontrada.", 404);
}
