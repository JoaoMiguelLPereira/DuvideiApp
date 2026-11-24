import {
  slotsOverlap,
  WEEKDAY_NAMES,
  type CreateClassSlotsInput,
  type UpdateClassSlotInput,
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

/** A matéria precisa estar na lista do período; a aula é apagada junto com ela. */
async function assertEnrolled(
  client: Client,
  userId: string,
  term: string,
  subjectId: string,
) {
  const enrollment = await client.enrollment.findUnique({
    where: { userId_term_subjectId: { userId, term, subjectId } },
    select: { subjectId: true },
  });
  if (!enrollment) {
    throw new ClassSlotError("Adicione essa matéria ao período antes.", 404);
  }
}

function assertFree(
  existing: ClassSlotEntry[],
  slot: { weekday: number; startTime: string; endTime: string },
) {
  const clash = existing.find((other) => slotsOverlap(other, slot));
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

  const [existing] = await Promise.all([
    findSlots(prisma, userId, input.term),
    assertEnrolled(prisma, userId, input.term, input.subjectId),
  ]);
  for (const weekday of weekdays) assertFree(existing, { ...slot, weekday });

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

  const [existing] = await Promise.all([
    findSlots(prisma, userId, current.term),
    assertEnrolled(prisma, userId, current.term, input.subjectId),
  ]);
  assertFree(
    existing.filter((slot) => slot.id !== slotId),
    input,
  );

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
