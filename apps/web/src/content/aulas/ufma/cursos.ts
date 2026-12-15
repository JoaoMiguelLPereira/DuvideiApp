import type { Module } from "../index";
import type { Lesson } from "../types";

/**
 * Fenômenos Mecânicos e Fenômenos Oscilatórios, Ondas e Óptica da UFMA, na
 * divisão de aulas da UFMA, montadas só com aulas que já existem (UERJ, UFRJ e
 * UFRRJ).
 */
type FindLesson = (courseSlug: string, lessonSlug: string) => Lesson;

const f = (find: FindLesson, course: string) => (slug: string) => find(course, slug);

export function fenomenosMecanicosUfmaModules(find: FindLesson): Module[] {
  const f1 = f(find, "ufrj-fisica-1");
  return [
    {
      title: "Grandezas Físicas",
      symbol: "m",
      lessons: ["dimensoes-e-unidades", "algarismos-significativos", "vetores"].map((slug) => find("uerj-fisica-1", slug)),
    },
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
    { title: "Cinemática Angular", symbol: "ω", lessons: [f1("movimento-circular-uniforme")] },
    {
      title: "Leis de Newton",
      symbol: "F",
      lessons: ["leis-de-newton", "forcas-peso-normal-e-tracao", "atrito", "forcas-elastica-centripeta-e-de-arraste"].map(f1),
    },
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
    {
      title: "Gravitação",
      symbol: "G",
      lessons: ["forca-e-campo-gravitacional", "orbitas-circulares", "energia-em-orbitas-circulares"].map((slug) => find("ufrrj-fisica-2", slug)),
    },
  ];
}

export function oscilatoriosUfmaModules(find: FindLesson): Module[] {
  const f2 = f(find, "ufrj-fisica-2");
  const f4 = f(find, "ufrj-fisica-4");
  return [
    { title: "MHS e MHA", symbol: "k", lessons: ["introducao-ao-mhs", "oscilador-massa-mola", "energia-no-mhs", "pendulos"].map(f2) },
    {
      title: "Ondas",
      symbol: "λ",
      lessons: ["introducao-a-ondas", "ondas-e-pulsos-na-corda", "interferencia-de-ondas-transversais", "ondas-sonoras"].map(f2),
    },
    {
      title: "Magnetismo",
      symbol: "B",
      lessons: ["campo-e-forca-magnetica", "lei-de-biot-savart", "lei-de-ampere", "lei-de-faraday-e-lei-de-lenz", "circuitos-ca"].map(
        f(find, "ufrrj-fisica-3"),
      ),
    },
    {
      title: "Ondas Eletromagnéticas e Luz",
      symbol: "c",
      lessons: [
        "introducao-a-ondas-eletromagneticas",
        "energia-da-luz-e-vetor-de-poynting",
        "momento-linear-pressao-e-forca-da-luz",
        "polarizacao-da-luz",
      ].map(f4),
    },
    { title: "Fenômenos da Luz", symbol: "θ", lessons: ["refracao-e-reflexao", "efeitos-da-refracao-e-da-reflexao"].map(f4) },
    { title: "Óptica Física", symbol: "a", lessons: [f4("interferencia")] },
  ];
}
