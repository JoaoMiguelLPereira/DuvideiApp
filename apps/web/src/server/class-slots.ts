import {
  slotsOverlap,
  WEEKDAY_NAMES,
  type CreateClassSlotsInput,
  type CreateScheduleActivityInput,
  type UpdateClassSlotInput,
  type UpdateScheduleActivityInput,
} from "@respondeaki/core";
import { prisma, type Prisma } from "@respondeaki/db";

export class ClassSlotError extends Error {
  constructor(
    message: string,
    readonly status = 400,
  ) {
    super(message);
    this.name = "ClassSlotError";
  }
}

export type ClassSlotEntry = {
  id: string;
  subjectId: string;
  subjectName: string;
  weekday: number;
  startTime: string;
  endTime: string;
  room: string | null;
};

/** Atividade da grade fora das aulas: estágio, academia, curso... */
export type ScheduleActivityEntry = {
  id: string;
  title: string;
  weekday: number;
  startTime: string;
  endTime: string;
  place: string | null;
};

type Client = Prisma.TransactionClient;

async function findSlots(
  client: Client,
  userId: string,
  term: string,
): Promise<ClassSlotEntry[]> {
  const rows = await client.classSlot.findMany({
    where: { userId, term },
    orderBy: [{ weekday: "asc" }, { startTime: "asc" }],
    select: {
      id: true,
      subjectId: true,
      weekday: true,
      startTime: true,
      endTime: true,
      room: true,
      enrollment: { select: { subject: { select: { name: true } } } },
    },
  });

  return rows.map(({ enrollment, ...slot }) => ({
    ...slot,
    subjectName: enrollment.subject.name,
  }));
}

export async function listClassSlots(
  userId: string,
  term: string,
): Promise<ClassSlotEntry[]> {
  return findSlots(prisma, userId, term);
}

/**
 * A aula pede a matéria na lista do período: se ainda não está, entra agora.
 * Assim a grade é o único lugar para montar as matérias do semestre.
 */
async function ensureEnrolled(
  client: Client,
  userId: string,
  term: string,
  subjectId: string,
) {
  const subject = await client.subject.findUnique({
    where: { id: subjectId },
    select: { id: true },
  });
  if (!subject) throw new ClassSlotError("Matéria inválida.", 404);

  await client.enrollment.upsert({
    where: { userId_term_subjectId: { userId, term, subjectId } },
    create: { userId, term, subjectId },
    update: {},
    select: { subjectId: true },
  });
}

async function findActivities(
  userId: string,
  term: string,
): Promise<ScheduleActivityEntry[]> {
  return prisma.scheduleActivity.findMany({
    where: { userId, term },
    orderBy: [{ weekday: "asc" }, { startTime: "asc" }],
    select: {
      id: true,
      title: true,
      weekday: true,
      startTime: true,
      endTime: true,
      place: true,
    },
  });
}

export async function listScheduleActivities(
  userId: string,
  term: string,
): Promise<ScheduleActivityEntry[]> {
  return findActivities(userId, term);
}

/**
 * Tudo o que ocupa horário na semana: aulas e atividades. As atividades vêm
 * no formato de aula (o nome no lugar da matéria), para o cronograma de
 * estudos mostrar e desviar delas.
 */
export async function listBusySlots(
  userId: string,
  term: string,
): Promise<ClassSlotEntry[]> {
  const [slots, activities] = await Promise.all([
    findSlots(prisma, userId, term),
    findActivities(userId, term),
  ]);
  return [
    ...slots,
    ...activities.map((activity) => ({
      id: activity.id,
      subjectId: `atividade:${activity.id}`,
      subjectName: activity.title,
      weekday: activity.weekday,
      startTime: activity.startTime,
      endTime: activity.endTime,
      room: activity.place,
    })),
  ];
}

/** Não deixa bater com outra aula nem com outra atividade. */
async function assertFree(
  userId: string,
  term: string,
  slot: { weekday: number; startTime: string; endTime: string },
  ignoreId?: string,
) {
  const busy = await listBusySlots(userId, term);
  const clash = busy.find(
    (other) => other.id !== ignoreId && slotsOverlap(other, slot),
  );
  if (clash) {
    throw new ClassSlotError(
      `Bate com ${clash.subjectName} (${WEEKDAY_NAMES[clash.weekday]}, ${clash.startTime} às ${clash.endTime}).`,
      409,
    );
  }
}

export async function createClassSlots(
  userId: string,
  input: CreateClassSlotsInput,
): Promise<void> {
  const { weekdays, room, ...slot } = input;

  for (const weekday of weekdays) {
    await assertFree(userId, input.term, { ...slot, weekday });
  }
  await ensureEnrolled(prisma, userId, input.term, input.subjectId);

  await prisma.classSlot.createMany({
    data: weekdays.map((weekday) => ({
      ...slot,
      userId,
      weekday,
      room: room || null,
    })),
  });
}

export async function updateClassSlot(
  userId: string,
  slotId: string,
  input: UpdateClassSlotInput,
): Promise<void> {
  const current = await prisma.classSlot.findFirst({
    where: { id: slotId, userId },
    select: { term: true },
  });
  if (!current) throw new ClassSlotError("Aula não encontrada.", 404);

  await assertFree(userId, current.term, input, slotId);
  await ensureEnrolled(prisma, userId, current.term, input.subjectId);

  await prisma.classSlot.updateMany({
    where: { id: slotId, userId },
    data: { ...input, room: input.room || null },
  });
}

export async function deleteClassSlot(
  userId: string,
  slotId: string,
): Promise<void> {
  const { count } = await prisma.classSlot.deleteMany({
    where: { id: slotId, userId },
  });
  if (count === 0) throw new ClassSlotError("Aula não encontrada.", 404);
}

export async function createScheduleActivities(
  userId: string,
  input: CreateScheduleActivityInput,
): Promise<void> {
  const { weekdays, place, term, ...activity } = input;
  for (const weekday of weekdays) {
    await assertFree(userId, term, { ...activity, weekday });
  }

  await prisma.scheduleActivity.createMany({
    data: weekdays.map((weekday) => ({
      ...activity,
      userId,
      term,
      weekday,
      place: place || null,
    })),
  });
}

export async function updateScheduleActivity(
  userId: string,
  activityId: string,
  input: UpdateScheduleActivityInput,
): Promise<void> {
  const current = await prisma.scheduleActivity.findFirst({
    where: { id: activityId, userId },
    select: { term: true },
  });
  if (!current) throw new ClassSlotError("Atividade não encontrada.", 404);

  await assertFree(userId, current.term, input, activityId);

  await prisma.scheduleActivity.updateMany({
    where: { id: activityId, userId },
    data: { ...input, place: input.place || null },
  });
}

export async function deleteScheduleActivity(
  userId: string,
  activityId: string,
): Promise<void> {
  const { count } = await prisma.scheduleActivity.deleteMany({
    where: { id: activityId, userId },
  });
  if (count === 0) throw new ClassSlotError("Atividade não encontrada.", 404);
}
