import type { Module } from "../index";
import type { Lesson } from "../types";

import { part } from "./partes";

/**
 * Cálculo IIIA da UFF, na divisão de aulas da UFF, montado só com o conteúdo
 * que já existe (Cálculo 3 e a aula de Cônicas do Cálculo IIB). Ficam de fora
 * até serem escritas: Aplicação de Integrais Triplas (os exercícios dela
 * entram em Métodos), Introdução às Curvas, Parametrização de Curvas e os
 * blocos de Integrais de Linha e de Superfície.
 */
export function calculo3aModules(lessons: {
  /** aulas da UFRJ já com as explicações dos exercícios */
  ufrj: (courseSlug: string, lessonSlug: string) => Lesson;
  /** aulas do Cálculo IIB da UFF, para as que se repetem */
  uff2b: (lessonSlug: string) => Lesson;
}): Module[] {
  const duplas = lessons.ufrj("ufrj-calculo-3", "integrais-duplas");
  const triplas = lessons.ufrj("ufrj-calculo-3", "integrais-triplas");

  return [
    {
      title: "Integrais duplas",
      symbol: "∬",
      lessons: [
        part({
          slug: "introducao-as-integrais-duplas",
          title: "Introdução às Integrais Duplas",
          summary: "A integral dupla como volume e o teorema de Fubini em retângulos.",
          goals: [
            "entender a integral dupla como volume",
            "calcular integrais iteradas em retângulos",
          ],
          sections: [{ from: duplas, id: "fubini" }],
          exercises: [{ from: duplas, at: ["0.0", "0.3"] }],
          moreTopics: duplas.moreTopics,
        }),
        part({
          slug: "metodos-de-resolucao-de-integrais-duplas-parte-1",
          title: "Métodos de Resolução de Integrais Duplas - Parte I",
          summary: "Regiões gerais e a troca da ordem de integração.",
          goals: [
            "montar os limites em regiões gerais",
            "trocar a ordem de integração",
          ],
          sections: [{ from: duplas, id: "regioes-gerais" }],
          exercises: [{ from: duplas, at: ["0.1", "1.0", "2.0", "3.2"] }],
          moreTopics: duplas.moreTopics,
        }),
        part({
          slug: "metodos-de-resolucao-de-integrais-duplas-parte-2",
          title: "Métodos de Resolução de Integrais Duplas - Parte II",
          summary: "Mudança para coordenadas polares.",
          goals: ["passar uma integral dupla para polares"],
          sections: [{ from: duplas, id: "polares" }],
          exercises: [{ from: duplas, at: ["1.1", "2.1", "3.0", "3.1"] }],
          moreTopics: duplas.moreTopics,
        }),
        part({
          slug: "aplicacoes-de-integrais-duplas",
          title: "Aplicações de Integrais Duplas",
          summary: "Área, volume, massa e centro de massa.",
          goals: ["calcular área, volume, massa e centro de massa"],
          sections: [{ from: duplas, id: "aplicacoes" }],
          exercises: [{ from: duplas, at: ["0.2", "1.2", "2.2"] }],
          moreTopics: duplas.moreTopics,
        }),
      ],
    },
    {
      title: "Integrais triplas",
      symbol: "∭",
      lessons: [
        part({
          slug: "introducao-as-integrais-triplas",
          title: "Introdução às Integrais Triplas",
          summary: "A integral tripla em caixas e em sólidos simples.",
          goals: [
            "calcular integrais triplas iteradas",
            "montar os limites de um sólido",
          ],
          sections: [{ from: triplas, id: "triplas" }],
          exercises: [{ from: triplas, at: ["0.0", "0.1", "0.2", "1.2", "3.2"] }],
          moreTopics: triplas.moreTopics,
        }),
        part({
          slug: "metodos-de-resolucao-de-integrais-triplas",
          title: "Métodos de Resolução de Integrais Triplas",
          summary: "Coordenadas cilíndricas e esféricas, com volumes e centro de massa.",
          goals: [
            "usar coordenadas cilíndricas",
            "usar coordenadas esféricas",
          ],
          sections: [
            { from: triplas, id: "cilindricas" },
            { from: triplas, id: "esfericas" },
          ],
          exercises: [
            {
              from: triplas,
              at: ["0.3", "1.0", "1.1", "2.0", "2.1", "2.2", "3.0", "3.1"],
            },
          ],
          moreTopics: triplas.moreTopics,
        }),
      ],
    },
    {
      title: "Curvas e superfícies",
      symbol: "x²",
      lessons: [lessons.uff2b("conicas")],
    },
  ];
}
