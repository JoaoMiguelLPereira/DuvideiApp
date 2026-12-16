import type { LessonExercise } from "../types";

/** Exercício curto: enunciado, dica, um ou mais passos e resposta. */
export function q(
  statement: string,
  hint: string,
  steps: string | string[],
  answer: string,
): LessonExercise {
  return { statement, hint, steps: Array.isArray(steps) ? steps : [steps], answer };
}
