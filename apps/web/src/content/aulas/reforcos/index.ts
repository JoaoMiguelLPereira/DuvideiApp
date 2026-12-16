import type { Lesson } from "../types";
import type { Reforco } from "./types";

import { EDO_PRIMEIRA_ORDEM } from "./edo-primeira-ordem";
import { EDO_SEGUNDA_ORDEM } from "./edo-segunda-ordem";
import { EDO_SISTEMAS } from "./edo-sistemas";
import { LAPLACE } from "./laplace";

/**
 * Reforços por aula: mais explicação e mais exercícios para as aulas que
 * ficaram curtas. A chave é o slug, então o reforço vale em todas as
 * faculdades que usam a aula. Os exercícios novos entram no fim de cada nível,
 * para não mudar a posição dos que já existiam (progresso e explicações).
 */
const REFORCOS: Record<string, Reforco> = {
  ...EDO_PRIMEIRA_ORDEM,
  ...EDO_SEGUNDA_ORDEM,
  ...EDO_SISTEMAS,
  ...LAPLACE,
};

export function reforcar(lesson: Lesson): Lesson {
  const extra = REFORCOS[lesson.slug];
  if (!extra) return lesson;
  const ids = new Set(lesson.sections.map((section) => section.id));
  const fresh = (sections: Reforco["before"]) =>
    (sections ?? []).filter((section) => !ids.has(section.id));
  const seen = new Set(lesson.exercises.flat().map((item) => item.statement));
  return {
    ...lesson,
    sections: [...fresh(extra.before), ...lesson.sections, ...fresh(extra.after)],
    exercises: lesson.exercises.map((group, level) => [
      ...group,
      ...(extra.exercises?.[level] ?? []).filter((item) => !seen.has(item.statement)),
    ]) as Lesson["exercises"],
  };
}
