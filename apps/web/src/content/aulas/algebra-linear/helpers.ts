import type { LessonExercise } from "../types";

/** Texto com LaTeX sem precisar escapar as barras. */
export const r = String.raw;

/** Exercício: enunciado, dica, passos e resposta. */
export function ex(
  statement: string,
  hint: string,
  steps: string[],
  answer: string,
): LessonExercise {
  return { statement, hint, steps, answer };
}

/** Matriz em LaTeX, linha por linha: m([1, 2], [3, 4]). */
export function m(...rows: (string | number)[][]): string {
  return `\\begin{bmatrix}${rows.map((row) => row.join("&")).join("\\\\")}\\end{bmatrix}`;
}

/** Vetor coluna em LaTeX: col(1, 2, 3). */
export function col(...entries: (string | number)[]): string {
  return m(...entries.map((entry) => [entry]));
}
