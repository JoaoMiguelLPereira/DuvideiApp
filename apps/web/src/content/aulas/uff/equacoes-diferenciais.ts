import type { Module } from "../index";
import type { Lesson } from "../types";

import { part } from "./partes";

/**
 * Equações Diferenciais da UFF, na divisão de aulas da UFF. As aulas 1 a 12
 * são as mesmas do Cálculo 4 da UFRJ; Sistema de EDO - Homogêneo vem da
 * Álgebra Linear. Fica de fora até ser escrita: Sistema de EDO - Não
 * Homogêneo.
 */
export function equacoesDiferenciaisModules(lessons: {
  /** aulas da UFRJ já com as explicações dos exercícios */
  ufrj: (courseSlug: string, lessonSlug: string) => Lesson;
}): Module[] {
  const c4 = (slug: string) => lessons.ufrj("ufrj-calculo-4", slug);
  const diagonalizacao = lessons.ufrj("ufrj-algebra-linear", "diagonalizacao-aplicacoes");

  return [
    {
      title: "Sequências e Séries",
      symbol: "aₙ",
      lessons: [
        c4("calculo-do-limite-de-uma-sequencia"),
        c4("introducao-as-series"),
        c4("criterios-para-convergencia-de-series-parte-1"),
        c4("criterios-para-convergencia-de-series-parte-2"),
      ],
    },
    {
      title: "Série de Potência",
      symbol: "Σ",
      lessons: [
        c4("series-de-potencia"),
        c4("serie-de-taylor-e-de-maclaurin"),
        c4("solucoes-de-edos-por-series"),
      ],
    },
    {
      title: "Transformada de Laplace",
      symbol: "ℒ",
      lessons: [
        c4("calculo-de-transformadas-de-funcoes-1"),
        c4("calculo-de-transformadas-de-funcoes-2"),
        c4("transformadas-inversas"),
        c4("transformadas-topicos-adicionais"),
        c4("edo-com-transformada-de-laplace"),
      ],
    },
    {
      title: "Sistema de EDO",
      symbol: "x′=Ax",
      lessons: [
        part({
          slug: "sistema-de-edo-homogeneo",
          title: "Sistema de EDO - Homogêneo",
          summary: "Resolver x′ = Ax com autovalores e autovetores.",
          goals: ["resolver sistemas lineares homogêneos com autovalores"],
          sections: [{ from: diagonalizacao, id: "edo" }],
          exercises: [{ from: diagonalizacao, at: ["3.2", "3.3"] }],
          moreTopics: diagonalizacao.moreTopics,
        }),
      ],
    },
  ];
}
