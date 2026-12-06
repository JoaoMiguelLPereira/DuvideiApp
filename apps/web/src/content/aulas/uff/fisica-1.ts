import {
  f1EnergiaOrbitas,
  f1ForcaCampoGravitacional,
  f1LeisDeKepler,
  f1OrbitasCirculares,
} from "../fisica/f1-gravitacao";
import type { Module } from "../index";
import type { Lesson } from "../types";

/**
 * Física 1 da UFF, na divisão de aulas da UFF. As aulas são as da Física 1
 * da UFRJ (com Sistemas de Partículas antes de Energia), mais Gravitação,
 * escrita só para a UFF, e MHS e MHA, que na UFRJ ficam na Física 2.
 */
export function fisica1Modules(lessons: {
  /** aulas da UFRJ */
  ufrj: (courseSlug: string, lessonSlug: string) => Lesson;
}): Module[] {
  const f1 = (slug: string) => lessons.ufrj("ufrj-fisica-1", slug);
  const f2 = (slug: string) => lessons.ufrj("ufrj-fisica-2", slug);

  return [
    { title: "Grandezas Físicas", symbol: "m", lessons: [f1("vetores")] },
    {
      title: "Cinemática Retilínea",
      symbol: "g",
      lessons: [
        f1("velocidade-e-aceleracao"),
        f1("movimento-retilineo-uniformemente-variado"),
        f1("movimento-em-duas-ou-tres-dimensoes"),
        f1("lancamento-horizontal-e-obliquo"),
        f1("movimento-relativo"),
      ],
    },
    {
      title: "Cinemática Angular",
      symbol: "ω",
      lessons: [f1("movimento-circular-uniforme"), f1("movimento-circular-acelerado")],
    },
    {
      title: "Leis de Newton",
      symbol: "F",
      lessons: [
        f1("leis-de-newton"),
        f1("forcas-peso-normal-e-tracao"),
        f1("atrito"),
        f1("forcas-elastica-centripeta-e-de-arraste"),
      ],
    },
    {
      title: "Sistemas de Partículas",
      symbol: "p",
      lessons: [
        f1("momento-linear-e-impulso"),
        f1("conservacao-do-momento-linear"),
        f1("colisoes"),
        f1("centro-de-massa"),
      ],
    },
    {
      title: "Energia",
      symbol: "K",
      lessons: [
        f1("energia-cinetica-e-potencial"),
        f1("conservacao-de-energia"),
        f1("trabalho"),
        f1("forcas-conservativas-e-nao-conservativas"),
        f1("relacionando-energia-potencial-e-forca"),
      ],
    },
    {
      title: "Dinâmica de Rotação",
      symbol: "I",
      lessons: [f1("momento-de-inercia"), f1("torque"), f1("momento-angular")],
    },
    {
      title: "Gravitação",
      symbol: "G",
      lessons: [
        f1ForcaCampoGravitacional,
        f1OrbitasCirculares,
        f1EnergiaOrbitas,
        f1LeisDeKepler,
      ],
    },
    {
      title: "MHS e MHA",
      symbol: "k",
      lessons: [
        f2("introducao-ao-mhs"),
        f2("oscilador-massa-mola"),
        f2("energia-no-mhs"),
        f2("pendulos"),
        f2("mha-e-oscilacoes-forcadas"),
      ],
    },
  ];
}
