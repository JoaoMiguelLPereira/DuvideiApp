import type { Module } from "../index";
import type { Lesson } from "../types";

/**
 * Física 1 e 2 do IME, na divisão de aulas do IME, montadas só com aulas que
 * já existem (UFRJ e UFRRJ).
 */
type FindLesson = (courseSlug: string, lessonSlug: string) => Lesson;

const f = (find: FindLesson, course: string) => (slug: string) => find(course, slug);

export function fisica1ImeModules(find: FindLesson): Module[] {
  const f1 = f(find, "ufrj-fisica-1");
  const f2 = f(find, "ufrj-fisica-2");
  const f3 = f(find, "ufrrj-fisica-3");
  return [
    {
      title: "Cinemática Retilínea",
      symbol: "g",
      lessons: [
        "velocidade-e-aceleracao",
        "movimento-retilineo-uniformemente-variado",
        "movimento-em-duas-ou-tres-dimensoes",
        "lancamento-horizontal-e-obliquo",
        "movimento-relativo",
      ].map(f1),
    },
    { title: "Cinemática Angular", symbol: "ω", lessons: ["movimento-circular-uniforme", "movimento-circular-acelerado"].map(f1) },
    { title: "Leis de Newton", symbol: "F", lessons: ["leis-de-newton", "forcas-peso-normal-e-tracao", "atrito"].map(f1) },
    {
      title: "Energia",
      symbol: "K",
      lessons: [
        "energia-cinetica-e-potencial",
        "conservacao-de-energia",
        "trabalho",
        "forcas-conservativas-e-nao-conservativas",
        "relacionando-energia-potencial-e-forca",
      ].map(f1),
    },
    {
      title: "Sistemas de Partículas",
      symbol: "p",
      lessons: ["momento-linear-e-impulso", "conservacao-do-momento-linear", "colisoes", "centro-de-massa"].map(f1),
    },
    { title: "Dinâmica de Rotação", symbol: "I", lessons: ["momento-de-inercia", "torque", "momento-angular"].map(f1) },
    { title: "Eletricidade", symbol: "E", lessons: ["cargas-eletricas", "potencial-eletrico"].map(f3) },
    { title: "Magnetismo", symbol: "B", lessons: ["campo-e-forca-magnetica", "lei-de-biot-savart"].map(f3) },
    { title: "MHS e MHA", symbol: "k", lessons: ["introducao-ao-mhs", "energia-no-mhs"].map(f2) },
    { title: "Fluidos", symbol: "ρ", lessons: ["introducao-aos-fluidos", "pressao-hidrostatica-e-empuxo", "hidrodinamica"].map(f2) },
  ];
}

export function fisica2ImeModules(find: FindLesson): Module[] {
  const f3 = f(find, "ufrrj-fisica-3");
  return [
    {
      title: "Eletricidade",
      symbol: "E",
      lessons: [
        "cargas-eletricas",
        "campo-eletrico-e-cargas-pontuais",
        "campo-eletrico-e-corpos-extensos",
        "lei-de-gauss",
        "potencial-eletrico",
        "capacitores",
      ].map(f3),
    },
    { title: "Circuitos Elétricos", symbol: "i", lessons: ["corrente-eletrica", "resistencia-e-lei-de-ohm", "potencia-e-forca-eletromotriz"].map(f3) },
    {
      title: "Magnetismo",
      symbol: "B",
      lessons: ["campo-e-forca-magnetica", "lei-de-biot-savart", "lei-de-ampere", "lei-de-faraday-e-lei-de-lenz", "inducao"].map(f3),
    },
    {
      title: "Termodinâmica",
      symbol: "T",
      lessons: ["gases-ideais", "primeira-lei-da-termodinamica", "segunda-lei-da-termodinamica"].map((slug) => find("ufrj-fisica-2", slug)),
    },
  ];
}
