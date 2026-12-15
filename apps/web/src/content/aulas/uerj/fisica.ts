import type { Module } from "../index";
import type { Lesson } from "../types";

import { circuitosComIndutores, circuitosI, circuitosII } from "./fisica-circuitos";
import { algarismosSignificativos, dimensoesEUnidades } from "./fisica-grandezas";

/**
 * Física 1, 2 e 3 da UERJ, na divisão de aulas da UERJ. Quase tudo vem da
 * Física 1, 2 e 3 da UFRJ; as aulas que a UFRJ não tem foram escritas para a
 * UERJ (fisica-*.ts desta pasta).
 */
type UfrjLesson = (courseSlug: string, lessonSlug: string) => Lesson;

export function fisica1UerjModules(ufrj: UfrjLesson): Module[] {
  const f1 = (slug: string) => ufrj("ufrj-fisica-1", slug);
  return [
    {
      title: "Grandezas Físicas",
      symbol: "m",
      lessons: [dimensoesEUnidades, algarismosSignificativos, f1("vetores")],
    },
    {
      title: "Cinemática Retilínea",
      symbol: "g",
      lessons: [
        f1("velocidade-e-aceleracao"),
        f1("movimento-retilineo-uniformemente-variado"),
        f1("movimento-em-duas-ou-tres-dimensoes"),
        f1("lancamento-horizontal-e-obliquo"),
      ],
    },
    {
      title: "Leis de Newton",
      symbol: "F⃗",
      lessons: [
        f1("leis-de-newton"),
        f1("forcas-peso-normal-e-tracao"),
        f1("atrito"),
        f1("forcas-elastica-centripeta-e-de-arraste"),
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
      ],
    },
    {
      title: "Sistemas de Partículas",
      symbol: "p⃗",
      lessons: [
        f1("momento-linear-e-impulso"),
        f1("conservacao-do-momento-linear"),
        f1("colisoes"),
        f1("centro-de-massa"),
      ],
    },
    {
      title: "Cinemática Angular",
      symbol: "ω",
      lessons: [f1("movimento-circular-uniforme"), f1("movimento-circular-acelerado")],
    },
    {
      title: "Dinâmica de Rotação",
      symbol: "I",
      lessons: [f1("momento-de-inercia"), f1("torque"), f1("momento-angular")],
    },
  ];
}

export function fisica2UerjModules(ufrj: UfrjLesson): Module[] {
  const f2 = (slug: string) => ufrj("ufrj-fisica-2", slug);
  return [
    {
      title: "Fluidos",
      symbol: "ρ",
      lessons: [
        f2("introducao-aos-fluidos"),
        f2("pressao-hidrostatica-e-empuxo"),
        f2("hidrodinamica"),
      ],
    },
    {
      title: "MHS e MHA",
      symbol: "x(t)",
      lessons: [
        f2("introducao-ao-mhs"),
        f2("oscilador-massa-mola"),
        f2("energia-no-mhs"),
        f2("pendulos"),
      ],
    },
    {
      title: "Ondas",
      symbol: "λ",
      lessons: [
        f2("introducao-a-ondas"),
        f2("ondas-e-pulsos-na-corda"),
        f2("interferencia-de-ondas-transversais"),
        f2("ondas-sonoras"),
        f2("tubos-sonoros-e-batimentos"),
        f2("efeito-doppler"),
      ],
    },
    {
      title: "Termodinâmica",
      symbol: "T",
      lessons: [
        f2("escalas-de-temperatura-e-dilatacao-termica"),
        f2("transferencia-de-calor"),
        f2("gases-ideais"),
        f2("primeira-lei-da-termodinamica"),
        f2("maquinas-termicas"),
        f2("segunda-lei-da-termodinamica"),
      ],
    },
  ];
}

export function fisica3UerjModules(ufrj: UfrjLesson): Module[] {
  const f3 = (slug: string) => ufrj("ufrj-fisica-3", slug);
  return [
    {
      title: "Eletricidade",
      symbol: "E⃗",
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
        circuitosI,
        circuitosII,
      ],
    },
    {
      title: "Magnetismo",
      symbol: "B⃗",
      lessons: [
        f3("campo-e-forca-magnetica"),
        f3("lei-de-biot-savart"),
        f3("lei-de-ampere"),
        f3("lei-de-faraday-e-lei-de-lenz"),
        f3("inducao"),
        circuitosComIndutores,
        f3("circuitos-ca"),
      ],
    },
  ];
}
