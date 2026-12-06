import type { LessonExercise } from "../types";

/**
 * Explicação mais completa de um exercício, escrita à parte do arquivo da aula.
 * `check` é o começo do enunciado: garante que a explicação foi parar no
 * exercício certo (se a ordem mudar, o site avisa em desenvolvimento).
 * `steps`, quando presente, substitui o passo a passo curto da aula.
 */
export type ExerciseNotes = { check: string } & Partial<
  Pick<LessonExercise, "steps" | "understand" | "pitfalls" | "takeaway">
>;

/** Por aula (slug) e por posição "nível.índice", começando de 0: "2.0" é o 1º de "Nível de prova". */
export type LessonNotes = Record<string, Record<string, ExerciseNotes>>;
