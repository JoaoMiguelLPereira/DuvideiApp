import type { LessonExercise, LessonSection } from "../types";

/**
 * Mais explicação e mais exercícios para uma aula que ficou curta. Vale para
 * todas as matérias que usam a aula (a chave é o slug da aula).
 */
export type Reforco = {
  /** seções que entram antes das que a aula já tem */
  before?: LessonSection[];
  /** seções que entram depois das que a aula já tem */
  after?: LessonSection[];
  /** exercícios que entram no fim de cada nível (Aquecimento, Fixação, Prova, Desafio) */
  exercises?: [LessonExercise[], LessonExercise[], LessonExercise[], LessonExercise[]];
};
