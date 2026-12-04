import {
  addDays,
  buildStudyPlan,
  dayKey,
  MAX_STUDY_BLOCKS,
  minutesOf,
  slotsOverlap,
  termOf,
  WEEKDAY_NAMES,
  type CreateStudyBlocksInput,
  type GeneratePlanInput,
  type UpdateStudyBlockInput,
} from "@respondeaki/core";
import { prisma } from "@respondeaki/db";

import { HttpError } from "@/lib/api-route";
import { listClassSlots } from "@/server/class-slots";
import { listEnrollments } from "@/server/enrollments";

export type StudyBlockEntry = {
  id: string;
  subjectId: string | null;
  subjectName: string | null;
  weekday: number;
  startTime: string;
  endTime: string;
  topic: string | null;
};

export async function listStudyBlocks(userId: string): Promise<StudyBlockEntry[]> {
  const rows = await prisma.studyBlock.findMany({
    where: { userId },
    orderBy: [{ weekday: "asc" }, { startTime: "asc" }],
    select: {
      id: true,
      subjectId: true,
      weekday: true,
      startTime: true,
      endTime: true,
      topic: true,
      subject: { select: { name: true } },
    },
  });
  return rows.map(({ subject, ...block }) => ({
    ...block,
    subjectName: subject?.name ?? null,
  }));
}

type Slot = { weekday: number; startTime: string; endTime: string };

/** Não deixa o bloco bater com outro bloco nem com aula da grade. */
async function assertFree(userId: string, slot: Slot, ignoreId?: string) {
  const term = termOf(dayKey(new Date()));
  const [blocks, classes] = await Promise.all([
    listStudyBlocks(userId),
    listClassSlots(userId, term),
  ]);
  const block = blocks.find((other) => other.id !== ignoreId && slotsOverlap(other, slot));
  if (block) {
    throw new HttpError(
      `Bate com outro bloco (${WEEKDAY_NAMES[block.weekday]}, ${block.startTime} às ${block.endTime}).`,
      409,
    );
  }
  const lesson = classes.find((other) => slotsOverlap(other, slot));
  if (lesson) {
    throw new HttpError(
      `Bate com a aula de ${lesson.subjectName} (${WEEKDAY_NAMES[lesson.weekday]}, ${lesson.startTime} às ${lesson.endTime}).`,
      409,
    );
  }
  return blocks.length;
}

async function assertSubject(subjectId: string | null | undefined) {
  if (!subjectId) return;
  const subject = await prisma.subject.findUnique({ where: { id: subjectId }, select: { id: true } });
  if (!subject) throw new HttpError("Matéria não encontrada.", 404);
}

export async function createStudyBlocks(userId: string, input: CreateStudyBlocksInput) {
  const { weekdays, ...block } = input;
  await assertSubject(block.subjectId);
  let count = 0;
  for (const weekday of weekdays) {
    count = await assertFree(userId, { ...block, weekday });
  }
  if (count + weekdays.length > MAX_STUDY_BLOCKS) {
    throw new HttpError(`O cronograma aceita até ${MAX_STUDY_BLOCKS} blocos.`, 422);
  }
  await prisma.studyBlock.createMany({
    data: weekdays.map((weekday) => ({
      userId,
      weekday,
      startTime: block.startTime,
      endTime: block.endTime,
      subjectId: block.subjectId ?? null,
      topic: block.topic || null,
    })),
  });
}

export async function updateStudyBlock(userId: string, id: string, input: UpdateStudyBlockInput) {
  const current = await prisma.studyBlock.findFirst({ where: { id, userId }, select: { id: true } });
  if (!current) throw new HttpError("Bloco não encontrado.", 404);
  await assertSubject(input.subjectId);
  await assertFree(userId, input, id);
  await prisma.studyBlock.update({
    where: { id },
    data: {
      weekday: input.weekday,
      startTime: input.startTime,
      endTime: input.endTime,
      subjectId: input.subjectId ?? null,
      topic: input.topic || null,
    },
  });
}

export async function deleteStudyBlock(userId: string, id: string) {
  const { count } = await prisma.studyBlock.deleteMany({ where: { id, userId } });
  if (count === 0) throw new HttpError("Bloco não encontrado.", 404);
}

export async function clearStudyBlocks(userId: string) {
  await prisma.studyBlock.deleteMany({ where: { userId } });
}

/**
 * Gera o cronograma com as matérias do período atual. Matéria com prova ou
 * trabalho na agenda nos próximos 21 dias ganha mais peso (quanto mais perto,
 * mais peso).
 */
export async function generateStudyPlan(userId: string, input: GeneratePlanInput) {
  const today = dayKey(new Date());
  const term = termOf(today);
  const [subjects, classes, agenda] = await Promise.all([
    listEnrollments(userId, term),
    listClassSlots(userId, term),
    prisma.agendaItem.findMany({
      where: {
        userId,
        doneAt: null,
        kind: { in: ["PROVA", "TRABALHO", "LISTA"] },
        subjectId: { not: null },
        date: {
          gte: new Date(`${today}T00:00:00Z`),
          lte: new Date(`${addDays(today, 21)}T00:00:00Z`),
        },
      },
      select: { subjectId: true, kind: true, date: true },
    }),
  ]);

  if (subjects.length === 0) {
    throw new HttpError("Adicione as matérias do período em Matérias antes de gerar.", 422);
  }

  const weights = new Map(subjects.map((subject) => [subject.id, 1]));
  for (const item of agenda) {
    if (!item.subjectId || !weights.has(item.subjectId)) continue;
    const days = Math.max(0, Math.round((item.date.getTime() - Date.parse(`${today}T00:00:00Z`)) / 86_400_000));
    const bonus = (item.kind === "PROVA" ? 2 : 1) * (days <= 7 ? 1.5 : days <= 14 ? 1 : 0.5);
    weights.set(item.subjectId, (weights.get(item.subjectId) ?? 1) + bonus);
  }

  const existing = input.replace ? [] : await listStudyBlocks(userId);
  const plan = buildStudyPlan(
    input,
    subjects.map((subject) => ({ id: subject.id, weight: weights.get(subject.id) ?? 1 })),
    [...classes, ...existing],
  );

  if (plan.length === 0) {
    throw new HttpError("Não sobrou horário livre nessa janela. Aumente a janela do dia ou escolha mais dias.", 422);
  }
  if (existing.length + plan.length > MAX_STUDY_BLOCKS) {
    throw new HttpError(`O cronograma aceita até ${MAX_STUDY_BLOCKS} blocos. Diminua as horas ou substitua o atual.`, 422);
  }

  await prisma.$transaction([
    ...(input.replace ? [prisma.studyBlock.deleteMany({ where: { userId } })] : []),
    prisma.studyBlock.createMany({
      data: plan.map((block) => ({ ...block, userId })),
    }),
  ]);

  const planned = plan.reduce((sum, block) => sum + minutesOf(block.endTime) - minutesOf(block.startTime), 0);
  return { blocks: plan.length, minutes: planned, wanted: input.weeklyHours * 60 };
}

export type WeekProgress = {
  subjectId: string | null;
  subjectName: string;
  plannedMinutes: number;
  studiedMinutes: number;
}[];

/** Segunda-feira da semana de `today` (YYYY-MM-DD). */
export function weekStart(today: string): string {
  const weekday = new Date(`${today}T12:00:00Z`).getUTCDay();
  return addDays(today, -((weekday + 6) % 7));
}

/** Planejado x estudado (cronômetro) por matéria, de segunda até hoje. */
export async function getWeekProgress(
  userId: string,
  blocks: StudyBlockEntry[],
  timeZone = "America/Sao_Paulo",
): Promise<WeekProgress> {
  const today = dayKey(new Date(), timeZone);
  const monday = weekStart(today);
  const sessions = await prisma.studySession.findMany({
    where: {
      userId,
      status: "DONE",
      startedAt: { gte: new Date(Date.parse(`${monday}T00:00:00Z`) - 86_400_000) },
    },
    select: { startedAt: true, durationSeconds: true, subjectId: true, subject: { select: { name: true } } },
  });

  const rows = new Map<string, { subjectId: string | null; subjectName: string; plannedMinutes: number; studiedMinutes: number }>();
  const row = (subjectId: string | null, subjectName: string) => {
    const key = subjectId ?? "__livre__";
    let entry = rows.get(key);
    if (!entry) {
      entry = { subjectId, subjectName, plannedMinutes: 0, studiedMinutes: 0 };
      rows.set(key, entry);
    }
    return entry;
  };

  for (const block of blocks) {
    row(block.subjectId, block.subjectName ?? "Estudo livre").plannedMinutes +=
      minutesOf(block.endTime) - minutesOf(block.startTime);
  }
  for (const session of sessions) {
    if (dayKey(session.startedAt, timeZone) < monday) continue;
    row(session.subjectId, session.subject?.name ?? "Estudo livre").studiedMinutes += Math.round(
      (session.durationSeconds ?? 0) / 60,
    );
  }

  return [...rows.values()].sort((a, b) => b.plannedMinutes - a.plannedMinutes || b.studiedMinutes - a.studiedMinutes);
}
