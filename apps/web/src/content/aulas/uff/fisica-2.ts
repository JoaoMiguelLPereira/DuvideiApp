import type { Module } from "../index";
import type { Lesson } from "../types";

import {
  uffCircuitos1,
  uffCircuitos2,
  uffCircuitosIndutores,
} from "./fisica-2-circuitos";

/**
 * Física 2 da UFF, na divisão de aulas da UFF. As aulas são as da Física 3
 * da UFRJ, mais Circuitos I, Circuitos II e Circuitos com Indutores, escritas
 * só para a UFF, e Introdução a Ondas Eletromagnéticas, que na UFRJ fica na
 * Física 4.
 */
export function fisica2Modules(lessons: {
  /** aulas da UFRJ */
  ufrj: (courseSlug: string, lessonSlug: string) => Lesson;
}): Module[] {
  const f3 = (slug: string) => lessons.ufrj("ufrj-fisica-3", slug);
  const f4 = (slug: string) => lessons.ufrj("ufrj-fisica-4", slug);

  return [
    {
      title: "Eletricidade",
      symbol: "E",
      lessons: [
        f3("cargas-eletricas"),
        f3("campo-eletrico-e-cargas-pontuais"),
        f3("campo-eletrico-e-corpos-extensos"),
        f3("lei-de-gauss"),
        f3("potencial-eletrico"),
        f3("capacitores"),
      ],
    },
    {
      title: "Circuitos Elétricos",
      symbol: "i",
      lessons: [
        f3("corrente-eletrica"),
        f3("resistencia-e-lei-de-ohm"),
        f3("potencia-e-forca-eletromotriz"),
        uffCircuitos1,
        uffCircuitos2,
      ],
    },
    {
      title: "Magnetismo",
      symbol: "B",
      lessons: [
        f3("campo-e-forca-magnetica"),
        f3("lei-de-biot-savart"),
        f3("lei-de-ampere"),
        f3("lei-de-faraday-e-lei-de-lenz"),
        f3("inducao"),
        uffCircuitosIndutores,
        f3("circuitos-ca"),
      ],
    },
    {
      title: "Ondas Eletromagnéticas e Luz",
      symbol: "c",
      lessons: [f4("introducao-a-ondas-eletromagneticas")],
    },
  ];
}
