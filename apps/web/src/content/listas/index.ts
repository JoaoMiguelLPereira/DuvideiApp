import type { ExamQuestion } from "@/content/provas";

import { preCalculoLista1 } from "./ufrj-pre-calculo-lista-1";
import { preCalculoLista2 } from "./ufrj-pre-calculo-lista-2";
import { preCalculoLista3 } from "./ufrj-pre-calculo-lista-3";
import { preCalculoLista4 } from "./ufrj-pre-calculo-lista-4";

/**
 * Listas de exercícios de cada curso. As questões usam o mesmo formato das
 * provas anteriores (enunciado, passos e resposta), então aparecem do mesmo
 * jeito, com a resolução escondida.
 */
export type ProblemSet = {
  slug: string;
  /** "Lista 1" */
  title: string;
  /** assunto, aparece embaixo do título */
  summary?: string;
  questions: ExamQuestion[];
};

const LISTS: Record<string, ProblemSet[]> = {
  "ufrj-pre-calculo": [preCalculoLista1, preCalculoLista2, preCalculoLista3, preCalculoLista4],
};

export function listsOf(courseSlug: string): ProblemSet[] {
  return LISTS[courseSlug] ?? [];
}

export function findList(courseSlug: string, listSlug: string): ProblemSet | undefined {
  return listsOf(courseSlug).find((list) => list.slug === listSlug);
}
