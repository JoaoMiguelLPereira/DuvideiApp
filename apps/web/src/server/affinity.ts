import { cache } from "react";

import { findInstitution } from "@respondeaki/core/engineering";
import { prisma } from "@respondeaki/db";

import type { Affinity } from "@/lib/affinity";

/** Faculdade e curso de alguém, para comparar com quem está vendo. */
export type Affiliation = {
  institutionId: string | null;
  /** o curso é comparado pelo nome (slug), em qualquer faculdade */
  courseSlug: string | null;
};

export { AFFINITY_LABEL, type Affinity } from "@/lib/affinity";

/** Uma consulta por página, mesmo chamada várias vezes. */
export const getAffiliation = cache(async function getAffiliation(
  userId: string,
): Promise<Affiliation> {
  const user = await prisma.user.findUnique({
    where: { id: userId },
    select: { institutionId: true, course: { select: { slug: true } } },
  });
  return {
    institutionId: user?.institutionId ?? null,
    courseSlug: user?.course?.slug ?? null,
  };
});

/** O que alguém tem em comum com quem está vendo (nada, para si mesmo). */
export function affinityOf(
  viewer: Affiliation,
  other: Affiliation,
  isSelf = false,
): Affinity | null {
  if (isSelf) return null;
  const sameInstitution =
    viewer.institutionId !== null && viewer.institutionId === other.institutionId;
  const sameCourse =
    viewer.courseSlug !== null && viewer.courseSlug === other.courseSlug;
  if (sameInstitution && sameCourse) return "turma";
  if (sameInstitution) return "faculdade";
  if (sameCourse) return "curso";
  return null;
}

/** "Universidade Federal do Rio de Janeiro" vira "UFRJ", quando há sigla. */
export function shortInstitution(slug: string, name: string): string {
  return findInstitution(slug)?.acronym || name;
}
