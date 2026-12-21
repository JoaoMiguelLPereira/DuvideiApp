import type { Lesson } from "../types";
import type { Reforco } from "./types";

import { BASICOS } from "./basicos";
import { CALCULO_1_DERIVADAS } from "./calculo-1-derivadas";
import { CALCULO_1_INTEGRAIS } from "./calculo-1-integrais";
import { CALCULO_1_LIMITES } from "./calculo-1-limites";
import { CALCULO_VETORIAL } from "./calculo-vetorial";
import { EDO_PRIMEIRA_ORDEM } from "./edo-primeira-ordem";
import { EDO_SEGUNDA_ORDEM } from "./edo-segunda-ordem";
import { EDO_SISTEMAS } from "./edo-sistemas";
import { FISICA_EXTRA } from "./fisica-extra";
import { INTEGRAIS_MULTIPLAS } from "./integrais-multiplas";
import { LAPLACE } from "./laplace";
import { MATEMATICA_EXTRA } from "./matematica-extra";
import { PRE_CALCULO } from "./pre-calculo";
import { VARIAS_VARIAVEIS } from "./varias-variaveis";
import { VARIAS_VARIAVEIS_2 } from "./varias-variaveis-2";

/** Junta os reforços de vários arquivos; o mesmo slug pode aparecer em mais de um. */
function merge(...parts: Record<string, Reforco>[]): Record<string, Reforco> {
  const all: Record<string, Reforco> = {};
  for (const part of parts) {
    for (const [slug, extra] of Object.entries(part)) {
      const prev = all[slug];
      all[slug] = prev
        ? {
            before: [...(prev.before ?? []), ...(extra.before ?? [])],
            after: [...(prev.after ?? []), ...(extra.after ?? [])],
            exercises: [0, 1, 2, 3].map((level) => [
              ...(prev.exercises?.[level] ?? []),
              ...(extra.exercises?.[level] ?? []),
            ]) as Reforco["exercises"],
          }
        : extra;
    }
  }
  return all;
}

/**
 * Reforços por aula: mais explicação e mais exercícios para as aulas que
 * ficaram curtas. A chave é o slug, então o reforço vale em todas as
 * faculdades que usam a aula. Os exercícios novos entram no fim de cada nível,
 * para não mudar a posição dos que já existiam (progresso e explicações).
 */
const REFORCOS = merge(
  PRE_CALCULO,
  CALCULO_1_LIMITES,
  CALCULO_1_DERIVADAS,
  CALCULO_1_INTEGRAIS,
  VARIAS_VARIAVEIS,
  VARIAS_VARIAVEIS_2,
  INTEGRAIS_MULTIPLAS,
  CALCULO_VETORIAL,
  EDO_PRIMEIRA_ORDEM,
  EDO_SEGUNDA_ORDEM,
  EDO_SISTEMAS,
  LAPLACE,
  MATEMATICA_EXTRA,
  FISICA_EXTRA,
  BASICOS,
);

const UPGRADED_BLOCKS = new Set(["intuition", "recipe", "compare", "checkpoint"]);

export function reforcar(lesson: Lesson): Lesson {
  const extra = REFORCOS[lesson.slug];
  if (!extra) return lesson;
  const upgraded = lesson.sections.some((section) =>
    section.blocks.some((block) => UPGRADED_BLOCKS.has(block.type)),
  );
  const ids = new Set(lesson.sections.map((section) => section.id));
  const fresh = (sections: Reforco["before"]) =>
    upgraded ? [] : (sections ?? []).filter((section) => !ids.has(section.id));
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
