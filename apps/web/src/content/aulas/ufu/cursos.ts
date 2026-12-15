import type { Module } from "../index";
import type { Lesson } from "../types";

/**
 * Física 1, 2 e 3 e Eletromagnetismo da UFU, na divisão de aulas da UFU,
 * montadas só com aulas que já existem (UFRJ e UFRRJ).
 */
type FindLesson = (courseSlug: string, lessonSlug: string) => Lesson;

const f = (find: FindLesson, course: string) => (slug: string) => find(course, slug);

const ELETRICIDADE = [
  "cargas-eletricas",
  "campo-eletrico-e-cargas-pontuais",
  "campo-eletrico-e-corpos-extensos",
  "lei-de-gauss",
  "potencial-eletrico",
  "capacitores",
];

export function fisica1UfuModules(find: FindLesson): Module[] {
  const f1 = f(find, "ufrj-fisica-1");
  return [
    {
      title: "Cinemática Retilínea",
      symbol: "g",
      lessons: ["velocidade-e-aceleracao", "movimento-retilineo-uniformemente-variado", "lancamento-horizontal-e-obliquo"].map(f1),
    },
    { title: "Cinemática Angular", symbol: "ω", lessons: ["movimento-circular-uniforme", "movimento-circular-acelerado"].map(f1) },
    {
      title: "Leis de Newton",
      symbol: "F",
      lessons: ["leis-de-newton", "forcas-peso-normal-e-tracao", "atrito", "forcas-elastica-centripeta-e-de-arraste"].map(f1),
    },
    {
      title: "Energia",
      symbol: "K",
      lessons: ["energia-cinetica-e-potencial", "conservacao-de-energia", "trabalho", "forcas-conservativas-e-nao-conservativas"].map(f1),
    },
    {
      title: "Sistemas de Partículas",
      symbol: "p",
      lessons: ["momento-linear-e-impulso", "conservacao-do-momento-linear", "colisoes", "centro-de-massa"].map(f1),
    },
    { title: "Dinâmica de Rotação", symbol: "I", lessons: ["momento-de-inercia", "torque", "momento-angular"].map(f1) },
  ];
}

export function fisica2UfuModules(find: FindLesson): Module[] {
  const f3 = f(find, "ufrrj-fisica-3");
  return [
    { title: "Eletricidade", symbol: "E", lessons: ELETRICIDADE.map(f3) },
    {
      title: "Circuitos Elétricos",
      symbol: "i",
      lessons: ["corrente-eletrica", "resistencia-e-lei-de-ohm", "potencia-e-forca-eletromotriz", "circuitos-i", "circuitos-ii"].map(f3),
    },
    {
      title: "Magnetismo",
      symbol: "B",
      lessons: ["campo-e-forca-magnetica", "lei-de-biot-savart", "lei-de-ampere", "lei-de-faraday-e-lei-de-lenz", "inducao", "circuitos-ca"].map(f3),
    },
    {
      title: "Quântica",
      symbol: "ψ",
      lessons: [
        "propriedades-dos-fotons",
        "radiacao-do-corpo-negro-e-espalhamento-compton",
        "espectros-atomicos-e-atomo-de-bohr",
        "dualidade-onda-particula-e-a-funcao-de-onda",
      ].map(f(find, "ufrj-fisica-4")),
    },
  ];
}

export function fisica3UfuModules(find: FindLesson): Module[] {
  const f2 = f(find, "ufrj-fisica-2");
  return [
    { title: "Fluidos", symbol: "ρ", lessons: ["introducao-aos-fluidos", "pressao-hidrostatica-e-empuxo", "hidrodinamica"].map(f2) },
    {
      title: "Termodinâmica",
      symbol: "T",
      lessons: [
        "escalas-de-temperatura-e-dilatacao-termica",
        "transferencia-de-calor",
        "gases-ideais",
        "primeira-lei-da-termodinamica",
        "maquinas-termicas",
        "segunda-lei-da-termodinamica",
      ].map(f2),
    },
    { title: "Ondas", symbol: "λ", lessons: ["introducao-a-ondas", "ondas-e-pulsos-na-corda", "interferencia-de-ondas-transversais"].map(f2) },
    {
      title: "Óptica Física",
      symbol: "a",
      lessons: ["interferencia", "interferencia-em-filmes-finos", "difracao", "difracao-por-multiplas-fendas", "redes-de-difracao"].map(
        f(find, "ufrj-fisica-4"),
      ),
    },
  ];
}

export function eletromagnetismoUfuModules(find: FindLesson): Module[] {
  const f3 = f(find, "ufrrj-fisica-3");
  return [
    { title: "Eletricidade", symbol: "E", lessons: ELETRICIDADE.map(f3) },
    {
      title: "Magnetismo",
      symbol: "B",
      lessons: [
        "campo-e-forca-magnetica",
        "lei-de-biot-savart",
        "lei-de-ampere",
        "lei-de-faraday-e-lei-de-lenz",
        "inducao",
        "circuitos-com-indutores",
        "circuitos-ca",
      ].map(f3),
    },
    {
      title: "Ondas Eletromagnéticas e Luz",
      symbol: "c",
      lessons: [
        "introducao-a-ondas-eletromagneticas",
        "energia-da-luz-e-vetor-de-poynting",
        "momento-linear-pressao-e-forca-da-luz",
        "polarizacao-da-luz",
      ].map(f(find, "ufrj-fisica-4")),
    },
  ];
}
