import type { Lesson, LessonExercise, LessonSection } from "../types";

/**
 * Monta uma aula nova a partir de pedaços de aulas que já existem: algumas
 * seções (ou só alguns blocos delas) e alguns exercícios, cada um no mesmo
 * nível em que estava. Serve para seguir a divisão de aulas de outra
 * faculdade sem reescrever o conteúdo.
 */
export function part(input: {
  slug: string;
  title: string;
  summary: string;
  goals: string[];
  sections: { from: Lesson; id: string; title?: string; blocks?: number[] }[];
  /** posições "nível.índice" na aula de origem */
  exercises: { from: Lesson; at: string[] }[];
  moreTopics?: string[];
}): Lesson {
  const sections: LessonSection[] = input.sections.map(
    ({ from, id, title, blocks }) => {
      const section = from.sections.find((item) => item.id === id);
      if (!section) throw new Error(`Seção ${from.slug}#${id} não existe.`);
      return {
        ...section,
        title: title ?? section.title,
        blocks: blocks
          ? blocks.map((index) => section.blocks[index])
          : section.blocks,
      };
    },
  );

  const exercises: Lesson["exercises"] = [[], [], [], []];
  for (const { from, at } of input.exercises) {
    for (const position of at) {
      const [level, index] = position.split(".").map(Number);
      const exercise: LessonExercise | undefined =
        from.exercises[level]?.[index];
      if (!exercise)
        throw new Error(`Exercício ${from.slug} ${position} não existe.`);
      exercises[level].push(exercise);
    }
  }

  return {
    slug: input.slug,
    title: input.title,
    summary: input.summary,
    goals: input.goals,
    sections,
    exercises,
    moreTopics: input.moreTopics ?? [],
  };
}
