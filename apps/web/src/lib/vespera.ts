import type { Course } from "@/content/aulas";
import type { Lesson, LessonExercise } from "@/content/aulas/types";

/** Roteiro de véspera de prova: as questões e o resumo de uma matéria. */

const QUESTIONS = 10;
/** fórmulas por aula no resumo: o suficiente para revisar, sem virar a aula inteira */
const FORMULAS_PER_LESSON = 3;

export type VesperaPick = { lesson: Lesson; exercise: LessonExercise };

/**
 * Dez questões espalhadas pelos temas, preferindo o nível "Prova" e caindo
 * para "Desafio" e "Fixação" quando a aula não tem. Sempre as mesmas para o
 * mesmo curso, para a pessoa poder voltar e refazer.
 */
export function pickQuestions(course: Course): VesperaPick[] {
  const withExercises = course.lessons.filter((lesson) =>
    lesson.exercises.some((group) => group.length > 0),
  );
  if (withExercises.length === 0) return [];

  const best = (lesson: Lesson, round: number): LessonExercise | undefined => {
    for (const level of [2, 3, 1, 0]) {
      const group = lesson.exercises[level] ?? [];
      if (group.length > round) return group[round];
    }
    return undefined;
  };

  // aulas espaçadas ao longo do curso; se houver menos de 10, dá mais voltas
  const picks: VesperaPick[] = [];
  const step = Math.max(1, withExercises.length / QUESTIONS);
  for (let round = 0; picks.length < QUESTIONS && round < 6; round++) {
    for (let index = 0; index < withExercises.length && picks.length < QUESTIONS; ) {
      const lesson = withExercises[Math.floor(index)];
      const exercise = lesson ? best(lesson, round) : undefined;
      if (lesson && exercise && !picks.some((item) => item.exercise === exercise)) {
        picks.push({ lesson, exercise });
      }
      index += round === 0 ? step : 1;
    }
  }
  const order = new Map(course.lessons.map((lesson, index) => [lesson.slug, index]));
  return picks.sort(
    (a, b) => (order.get(a.lesson.slug) ?? 0) - (order.get(b.lesson.slug) ?? 0),
  );
}

export function formulasOf(lesson: Lesson) {
  return lesson.sections
    .flatMap((section) => section.blocks)
    .filter(
      (block): block is { type: "formula"; title: string; text: string } =>
        block.type === "formula",
    )
    .slice(0, FORMULAS_PER_LESSON);
}
