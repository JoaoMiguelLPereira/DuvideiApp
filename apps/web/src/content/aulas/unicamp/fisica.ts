import type { Course, Module } from "../index";
import type { Lesson } from "../types";

import { equilibrioEmCorpos2D3D } from "./equilibrio-2d-3d";

/**
 * Física 1 a 4 da Unicamp, na divisão de aulas da Unicamp, montadas com aulas
 * que já existem (UFRJ, UERJ, UFRRJ e PUC-Rio). Equilíbrio Estático em Corpos
 * de 2 ou 3 Dimensões foi escrita para a Unicamp.
 */
type FindLesson = (courseSlug: string, lessonSlug: string) => Lesson;

const f = (find: FindLesson, course: string) => (slug: string) => find(course, slug);

export function fisica1UnicampModules(find: FindLesson): Module[] {
  const f1 = f(find, "ufrj-fisica-1");
  return [
    { title: "Grandezas Físicas", symbol: "m", lessons: [find("uerj-fisica-1", "dimensoes-e-unidades"), f1("vetores")] },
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
    {
      title: "Sistemas de Partículas",
      symbol: "p⃗",
      lessons: ["momento-linear-e-impulso", "conservacao-do-momento-linear", "colisoes", "centro-de-massa"].map(f1),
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
    { title: "Relatividade", symbol: "γ", lessons: [find("ufrj-fisica-4", "relatividade-do-tempo-e-das-distancias")] },
    {
      title: "Leis de Newton",
      symbol: "F⃗",
      lessons: ["leis-de-newton", "forcas-peso-normal-e-tracao", "atrito", "forcas-elastica-centripeta-e-de-arraste"].map(f1),
    },
    { title: "Cinemática Angular", symbol: "ω", lessons: ["movimento-circular-uniforme", "movimento-circular-acelerado"].map(f1) },
    { title: "Dinâmica de Rotação", symbol: "I", lessons: ["momento-de-inercia", "torque", "momento-angular"].map(f1) },
  ];
}

export function fisica2UnicampModules(find: FindLesson): Module[] {
  const f2 = f(find, "ufrj-fisica-2");
  const grav = f(find, "ufrrj-fisica-2");
  const est = f(find, "puc-rio-fisica-b-fis1026");
  return [
    {
      title: "Gravitação",
      symbol: "G",
      lessons: ["forca-e-campo-gravitacional", "energia-em-orbitas-circulares", "leis-de-kepler"].map(grav),
    },
    {
      title: "Estática",
      symbol: "τ",
      lessons: [
        est("introducao-ao-equilibrio-estatico"),
        est("equilibrio-estatico-em-cordas-e-barras"),
        equilibrioEmCorpos2D3D,
        est("elasticidade"),
      ],
    },
    { title: "Fluidos", symbol: "ρ", lessons: ["introducao-aos-fluidos", "pressao-hidrostatica-e-empuxo", "hidrodinamica"].map(f2) },
    {
      title: "MHS e MHA",
      symbol: "x(t)",
      lessons: ["introducao-ao-mhs", "oscilador-massa-mola", "energia-no-mhs", "pendulos", "mha-e-oscilacoes-forcadas"].map(f2),
    },
    {
      title: "Ondas",
      symbol: "λ",
      lessons: [
        "introducao-a-ondas",
        "ondas-e-pulsos-na-corda",
        "interferencia-de-ondas-transversais",
        "ondas-sonoras",
        "tubos-sonoros-e-batimentos",
        "efeito-doppler",
      ].map(f2),
    },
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
  ];
}

export function fisica3UnicampModules(ufrrjFisica3: Course): Module[] {
  // mesma divisão da Física 3 da UFRRJ (a da UERJ + Introdução a Ondas EM)
  return ufrrjFisica3.modules;
}

export function fisica4UnicampModules(find: FindLesson): Module[] {
  const f4 = f(find, "ufrj-fisica-4");
  return [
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
    {
      title: "Óptica Física",
      symbol: "a",
      lessons: ["interferencia", "interferencia-em-filmes-finos", "difracao", "difracao-por-multiplas-fendas", "redes-de-difracao"].map(f4),
    },
    {
      title: "Relatividade",
      symbol: "γ",
      lessons: [
        "relatividade-do-tempo-e-das-distancias",
        "transformacao-de-lorentz",
        "efeito-doppler-relativistico",
        "momento-e-energia-relativisticos",
      ].map(f4),
    },
    {
      title: "Quântica",
      symbol: "ψ",
      lessons: [
        ...[
          "propriedades-dos-fotons",
          "radiacao-do-corpo-negro-e-espalhamento-compton",
          "espectros-atomicos-e-atomo-de-bohr",
          "dualidade-onda-particula-e-a-funcao-de-onda",
          "equacao-de-schrodinger-independente-do-tempo",
        ].map(f4),
        find("puc-rio-fisica-4-fis1061", "atomo-de-hidrogenio"),
      ],
    },
  ];
}
