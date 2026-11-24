import { slugifySubject, type CreateSubjectInput } from "@respondeaki/core";
import { prisma } from "@respondeaki/db";

import { FALLBACK_INSTITUTION_SLUG } from "@/server/documents";

/** Curso genérico para quem ainda não informou o curso no perfil. */
async function getFallbackCourseId(): Promise<string> {
  const institution = await prisma.institution.upsert({
    where: { slug: FALLBACK_INSTITUTION_SLUG },
    update: {},
    create: { slug: FALLBACK_INSTITUTION_SLUG, name: "Geral" },
    select: { id: true },
  });

  const course = await prisma.course.upsert({
    where: {
      institutionId_slug: {
        institutionId: institution.id,
        slug: "outras-materias",
      },
    },
    update: {},
    create: {
      institutionId: institution.id,
      slug: "outras-materias",
      name: "Outras matérias",
    },
    select: { id: true },
  });

  return course.id;
}

/**
 * Cria a matéria no curso do usuário. Se ela já existir nesse curso (mesmo
 * nome, ignorando acento e caixa), devolve a existente em vez de duplicar.
 */
export async function createSubject(userId: string, input: CreateSubjectInput) {
  const user = await prisma.user.findUnique({
    where: { id: userId },
    select: { courseId: true },
  });

  const courseId = user?.courseId ?? (await getFallbackCourseId());
  const slug = slugifySubject(input.name);

  const subject = await prisma.subject.upsert({
    where: { courseId_slug: { courseId, slug } },
    update: {},
    create: { courseId, slug, name: input.name },
    select: {
      id: true,
      name: true,
      code: true,
      course: { select: { name: true } },
    },
  });

  return {
    id: subject.id,
    name: subject.name,
    code: subject.code,
    course: subject.course.name,
  };
}
