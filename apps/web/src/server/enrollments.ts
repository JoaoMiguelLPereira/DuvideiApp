import type { EnrollmentInput } from "@respondeaki/core";
import { prisma } from "@respondeaki/db";

export class EnrollmentError extends Error {
  constructor(
    message: string,
    readonly status = 400,
  ) {
    super(message);
    this.name = "EnrollmentError";
  }
}

export type EnrolledSubject = { id: string; name: string };

/** Matérias que o usuário puxou no período, em ordem alfabética. */
export async function listEnrollments(
  userId: string,
  term: string,
): Promise<EnrolledSubject[]> {
  const rows = await prisma.enrollment.findMany({
    where: { userId, term },
    select: { subject: { select: { id: true, name: true } } },
  });

  return rows
    .map((row) => row.subject)
    .sort((a, b) => a.name.localeCompare(b.name, "pt-BR", { numeric: true }));
}

export async function addEnrollment(
  userId: string,
  { subjectId, term }: EnrollmentInput,
): Promise<void> {
  const subject = await prisma.subject.findUnique({
    where: { id: subjectId },
    select: { id: true },
  });
  if (!subject) throw new EnrollmentError("Matéria inválida.", 404);

  // repetir não é erro: a matéria já está na lista
  await prisma.enrollment.upsert({
    where: { userId_term_subjectId: { userId, term, subjectId } },
    update: {},
    create: { userId, term, subjectId },
    select: { subjectId: true },
  });
}

export async function removeEnrollment(
  userId: string,
  { subjectId, term }: EnrollmentInput,
): Promise<void> {
  await prisma.enrollment.deleteMany({ where: { userId, term, subjectId } });
}
