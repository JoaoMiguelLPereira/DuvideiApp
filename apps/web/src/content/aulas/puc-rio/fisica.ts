import type { Module } from "../index";
import type { Lesson } from "../types";

import {
  atomoDeHidrogenio,
  elasticidade,
  equilibrioEmCordasEBarras,
  introducaoAoEquilibrioEstatico,
} from "./fisica-novas";

/**
 * Matérias de Física da PUC-Rio, na divisão de aulas da PUC-Rio, montadas
 * com as aulas de Física da UFRJ e da UERJ. Estática (Física B) e Átomo de
 * Hidrogênio (Física 4) foram escritas para a PUC-Rio.
 */
type FindLesson = (courseSlug: string, lessonSlug: string) => Lesson;

function blocks(find: FindLesson) {
  const f1 = (slug: string) => find("ufrj-fisica-1", slug);
  return {
    cinematica: (comLancamento = true): Module => ({
      title: "Cinemática Retilínea",
      symbol: "g",
      lessons: [
        "velocidade-e-aceleracao",
        "movimento-retilineo-uniformemente-variado",
        "movimento-em-duas-ou-tres-dimensoes",
        ...(comLancamento ? ["lancamento-horizontal-e-obliquo"] : []),
        "movimento-relativo",
      ].map(f1),
    }),
    angular: {
      title: "Cinemática Angular",
      symbol: "ω",
      lessons: ["movimento-circular-uniforme", "movimento-circular-acelerado"].map(f1),
    } as Module,
    newton: {
      title: "Leis de Newton",
      symbol: "F⃗",
      lessons: [
        "leis-de-newton",
        "forcas-peso-normal-e-tracao",
        "atrito",
        "forcas-elastica-centripeta-e-de-arraste",
      ].map(f1),
    } as Module,
    energia: {
      title: "Energia",
      symbol: "K",
      lessons: [
        "energia-cinetica-e-potencial",
        "conservacao-de-energia",
        "trabalho",
        "forcas-conservativas-e-nao-conservativas",
        "relacionando-energia-potencial-e-forca",
      ].map(f1),
    } as Module,
    particulas: {
      title: "Sistemas de Partículas",
      symbol: "p⃗",
      lessons: [
        "momento-linear-e-impulso",
        "conservacao-do-momento-linear",
        "colisoes",
        "centro-de-massa",
      ].map(f1),
    } as Module,
    rotacao: {
      title: "Dinâmica de Rotação",
      symbol: "I",
      lessons: ["momento-de-inercia", "torque", "momento-angular"].map(f1),
    } as Module,
  };
}

/** Física B (FIS1026). */
export function fisicaBModules(find: FindLesson): Module[] {
  const b = blocks(find);
  return [
    b.cinematica(),
    b.angular,
    b.energia,
    b.particulas,
    {
      title: "Estática",
      symbol: "τ",
      lessons: [introducaoAoEquilibrioEstatico, equilibrioEmCordasEBarras, elasticidade],
    },
    b.newton,
    b.rotacao,
  ];
}

/** Física 1 (FIS1033). */
export function fisica1Modules(find: FindLesson): Module[] {
  const b = blocks(find);
  return [b.cinematica(), b.angular, b.newton, b.energia, b.particulas, b.rotacao];
}

/** Física 2 (FIS1041): mesma divisão da Física 2 da UERJ. */
export function fisica2Modules(find: FindLesson): Module[] {
  const f2 = (slug: string) => find("ufrj-fisica-2", slug);
  return [
    {
      title: "Fluidos",
      symbol: "ρ",
      lessons: ["introducao-aos-fluidos", "pressao-hidrostatica-e-empuxo", "hidrodinamica"].map(f2),
    },
    {
      title: "MHS e MHA",
      symbol: "x(t)",
      lessons: ["introducao-ao-mhs", "oscilador-massa-mola", "energia-no-mhs", "pendulos"].map(f2),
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

/** Física 4 (FIS1061). */
export function fisica4Modules(find: FindLesson): Module[] {
  const f4 = (slug: string) => find("ufrj-fisica-4", slug);
  return [
    {
      title: "Fenômenos da Luz",
      symbol: "θ",
      lessons: ["refracao-e-reflexao", "efeitos-da-refracao-e-da-reflexao"].map(f4),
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
    {
      title: "Óptica Física",
      symbol: "a",
      lessons: [
        "interferencia",
        "interferencia-em-filmes-finos",
        "difracao",
        "difracao-por-multiplas-fendas",
        "redes-de-difracao",
      ].map(f4),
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
        atomoDeHidrogenio,
      ],
    },
  ];
}

/** Mecânica Newtoniana A (FIS1025). */
export function mecanicaNewtonianaAModules(find: FindLesson): Module[] {
  const b = blocks(find);
  return [
    {
      title: "Grandezas Físicas",
      symbol: "m",
      lessons: [find("uerj-fisica-1", "dimensoes-e-unidades")],
    },
    b.cinematica(false),
    b.angular,
  ];
}
