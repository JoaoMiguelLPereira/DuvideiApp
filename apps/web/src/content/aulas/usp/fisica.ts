import type { Course, Module } from "../index";
import type { Lesson } from "../types";

/**
 * Física 1 a 4 da USP, na divisão de aulas da USP, montadas só com aulas que
 * já existem (UFRJ, UERJ, UFRRJ e PUC-Rio).
 */
type FindLesson = (courseSlug: string, lessonSlug: string) => Lesson;

const f = (find: FindLesson, course: string) => (slug: string) => find(course, slug);

export function fisica1UspModules(find: FindLesson): Module[] {
  const f1 = f(find, "ufrj-fisica-1");
  const grav = f(find, "ufrrj-fisica-2");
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
    {
      title: "Leis de Newton",
      symbol: "F⃗",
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
      symbol: "p⃗",
      lessons: ["momento-linear-e-impulso", "conservacao-do-momento-linear", "colisoes", "centro-de-massa"].map(f1),
    },
    { title: "Dinâmica de Rotação", symbol: "I", lessons: ["momento-de-inercia", "torque", "momento-angular"].map(f1) },
    {
      title: "Gravitação",
      symbol: "G",
      lessons: ["forca-e-campo-gravitacional", "orbitas-circulares", "energia-em-orbitas-circulares"].map(grav),
    },
  ];
}

export function fisica2UspModules(find: FindLesson): Module[] {
  const f1 = f(find, "ufrj-fisica-1");
  const f2 = f(find, "ufrj-fisica-2");
  const f4 = f(find, "ufrj-fisica-4");
  return [
    {
      title: "Energia",
      symbol: "K",
      lessons: ["energia-cinetica-e-potencial", "conservacao-de-energia", "trabalho", "relacionando-energia-potencial-e-forca"].map(f1),
    },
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
    { title: "Óptica Física", symbol: "a", lessons: ["interferencia", "difracao"].map(f4) },
  ];
}

export function fisica3UspModules(uerjFisica3: Course, find: FindLesson): Module[] {
  const f4 = f(find, "ufrj-fisica-4");
  return [
    ...uerjFisica3.modules,
    {
      title: "Ondas Eletromagnéticas e Luz",
      symbol: "c",
      lessons: [
        "introducao-a-ondas-eletromagneticas",
        "energia-da-luz-e-vetor-de-poynting",
        "momento-linear-pressao-e-forca-da-luz",
      ].map(f4),
    },
  ];
}

export function fisica4UspModules(find: FindLesson): Module[] {
  const f4 = f(find, "ufrj-fisica-4");
  return [
    { title: "Fenômenos da Luz", symbol: "θ", lessons: [f4("refracao-e-reflexao")] },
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
