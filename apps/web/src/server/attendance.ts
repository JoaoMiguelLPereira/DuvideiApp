import { termOf, type ClassAttendanceInput } from "@respondeaki/core";
import { prisma } from "@respondeaki/db";

export class AttendanceError extends Error {
  constructor(
    message: string,
    readonly status = 400,
  ) {
    super(message);
    this.name = "AttendanceError";
  }
}

/** Presença marcada: matéria, dia (YYYY-MM-DD) e se foi à aula. */
export type AttendanceEntry = {
  subjectId: string;
  date: string;
  present: boolean;
};

function toDate(isoDate: string): Date {
  return new Date(`${isoDate}T00:00:00Z`);
}

/** Tudo o que foi marcado no período, para o calendário e a contagem de faltas. */
export async function listAttendance(
  userId: string,
  term: string,
): Promise<AttendanceEntry[]> {
  const rows = await prisma.classAttendance.findMany({
    where: { userId, term },
    select: { subjectId: true, date: true, present: true },
  });
  return rows.map((row) => ({
    subjectId: row.subjectId,
    date: row.date.toISOString().slice(0, 10),
    present: row.present,
  }));
}

/**
 * Marca (ou desmarca, com present null) a presença numa matéria num dia.
 * Só vale para dias que já chegaram e para matérias com aula na grade
 * naquele dia da semana.
 */
export async function setAttendance(
  userId: string,
  input: ClassAttendanceInput,
  today: string,
): Promise<void> {
  if (input.date > today) {
    throw new AttendanceError("Ainda não chegou esse dia.");
  }

  const term = termOf(input.date);
  const weekday = new Date(`${input.date}T00:00:00Z`).getUTCDay();
  const slot = await prisma.classSlot.findFirst({
    where: { userId, term, subjectId: input.subjectId, weekday },
    select: { id: true },
  });
  if (!slot) {
    throw new AttendanceError(
      "Essa matéria não tem aula nesse dia na sua grade.",
      404,
    );
  }

  const key = { userId, subjectId: input.subjectId, date: toDate(input.date) };
  if (input.present === null) {
    await prisma.classAttendance.deleteMany({ where: key });
    return;
  }

  await prisma.classAttendance.upsert({
    where: { userId_subjectId_date: key },
    create: { ...key, term, present: input.present },
    update: { present: input.present },
    select: { userId: true },
  });
}
