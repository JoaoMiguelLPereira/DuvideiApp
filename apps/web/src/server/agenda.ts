import {
  addDays,
  type AgendaKindValue,
  type CreateAgendaItemInput,
  type UpdateAgendaItemInput,
} from "@respondeaki/core";
import { prisma, type Prisma } from "@respondeaki/db";

export class AgendaError extends Error {
  constructor(
    message: string,
    readonly status = 400,
  ) {
    super(message);
    this.name = "AgendaError";
  }
}

export type AgendaEntry = {
  id: string;
  kind: AgendaKindValue;
  title: string;
  date: string;
  time: string | null;
  notes: string | null;
  done: boolean;
  subject: { id: string; name: string } | null;
};

function toDate(isoDate: string): Date {
  return new Date(`${isoDate}T00:00:00Z`);
}

/** Tudo que está por fazer, mais o que foi concluído nos últimos 60 dias. */
export async function listAgenda(
  userId: string,
  today: string,
): Promise<AgendaEntry[]> {
  const items = await prisma.agendaItem.findMany({
    where: {
      userId,
      OR: [{ doneAt: null }, { date: { gte: toDate(addDays(today, -60)) } }],
    },
    orderBy: [{ date: "asc" }, { createdAt: "asc" }],
    take: 500,
    select: {
      id: true,
      kind: true,
      title: true,
      date: true,
      time: true,
      notes: true,
      doneAt: true,
      subject: { select: { id: true, name: true } },
    },
  });

  return items
    .map(({ doneAt, date, ...item }) => ({
      ...item,
      date: date.toISOString().slice(0, 10),
      done: doneAt !== null,
    }))
    .sort(
      (a, b) =>
        a.date.localeCompare(b.date) ||
        // no mesmo dia, quem tem hora vem antes, em ordem
        (a.time ?? "99").localeCompare(b.time ?? "99"),
    );
}

async function assertSubject(subjectId: string | null | undefined) {
  if (!subjectId) return;
  const subject = await prisma.subject.findUnique({
    where: { id: subjectId },
    select: { id: true },
  });
  if (!subject) throw new AgendaError("Matéria inválida.", 404);
}

export async function createAgendaItem(
  userId: string,
  input: CreateAgendaItemInput,
): Promise<{ id: string }> {
  await assertSubject(input.subjectId);

  return prisma.agendaItem.create({
    data: {
      userId,
      kind: input.kind,
      title: input.title,
      date: toDate(input.date),
      time: input.time ?? null,
      subjectId: input.subjectId ?? null,
      notes: input.notes || null,
    },
    select: { id: true },
  });
}

export async function updateAgendaItem(
  userId: string,
  itemId: string,
  input: UpdateAgendaItemInput,
): Promise<void> {
  await assertSubject(input.subjectId);

  const data: Prisma.AgendaItemUncheckedUpdateManyInput = {};
  if (input.kind !== undefined) data.kind = input.kind;
  if (input.title !== undefined) data.title = input.title;
  if (input.date !== undefined) data.date = toDate(input.date);
  if (input.time !== undefined) data.time = input.time;
  if (input.subjectId !== undefined) data.subjectId = input.subjectId;
  if (input.notes !== undefined) data.notes = input.notes || null;
  if (input.done !== undefined) data.doneAt = input.done ? new Date() : null;

  // o userId no filtro impede mexer na agenda de outra pessoa
  const { count } = await prisma.agendaItem.updateMany({
    where: { id: itemId, userId },
    data,
  });
  if (count === 0) throw new AgendaError("Compromisso não encontrado.", 404);
}

export async function deleteAgendaItem(
  userId: string,
  itemId: string,
): Promise<void> {
  const { count } = await prisma.agendaItem.deleteMany({
    where: { id: itemId, userId },
  });
  if (count === 0) throw new AgendaError("Compromisso não encontrado.", 404);
}

/** O que ainda não foi feito e cai de hoje até `days` dias à frente (sem incluir o último). */
export async function listUpcomingAgenda(
  userId: string,
  today: string,
  days: number,
): Promise<AgendaEntry[]> {
  const items = await prisma.agendaItem.findMany({
    where: {
      userId,
      doneAt: null,
      date: { gte: toDate(today), lt: toDate(addDays(today, days)) },
    },
    orderBy: [{ date: "asc" }, { createdAt: "asc" }],
    take: 20,
    select: {
      id: true,
      kind: true,
      title: true,
      date: true,
      time: true,
      notes: true,
      subject: { select: { id: true, name: true } },
    },
  });

  return items
    .map(({ date, ...item }) => ({
      ...item,
      date: date.toISOString().slice(0, 10),
      done: false,
    }))
    .sort((a, b) => a.date.localeCompare(b.date) || (a.time ?? "99").localeCompare(b.time ?? "99"));
}
