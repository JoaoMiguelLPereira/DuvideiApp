import type { Module } from "../index";
import type { Lesson } from "../types";

import { merge } from "./cursos";

/**
 * Matérias de Física da Estácio (UNESA), na divisão de aulas da Estácio,
 * montadas com as aulas de Física da UFRJ e da UERJ. As de "Semana do
 * Cálculo" juntam várias aulas numa só.
 */
type FindLesson = (courseSlug: string, lessonSlug: string) => Lesson;

function pick(find: FindLesson) {
  return {
    f1: (slug: string) => find("ufrj-fisica-1", slug),
    f2: (slug: string) => find("ufrj-fisica-2", slug),
    f3: (slug: string) => find("uerj-fisica-3", slug),
    f4: (slug: string) => find("ufrj-fisica-4", slug),
    grandeza: (slug: string) => find("uerj-fisica-1", slug),
  };
}

/** Cinemática, Leis de Newton e Energia (Semana do Cálculo). */
export function cinematicaNewtonEnergiaModules(find: FindLesson): Module[] {
  const { f1 } = pick(find);
  return [
    {
      title: "Cinemática - Semana do Cálculo",
      symbol: "g",
      lessons: [
        merge("cinematica-retilinea", "Cinemática Retilínea", "Velocidade, aceleração, MRUV e movimento em duas ou três dimensões.", [
          f1("velocidade-e-aceleracao"),
          f1("movimento-retilineo-uniformemente-variado"),
          f1("movimento-em-duas-ou-tres-dimensoes"),
        ]),
        { ...f1("lancamento-horizontal-e-obliquo"), title: "Lançamentos" },
      ],
    },
    {
      title: "Leis de Newton - Semana do Cálculo",
      symbol: "F⃗",
      lessons: [
        merge("leis-de-newton", "Leis de Newton", "As três leis e as forças peso, normal e tração.", [
          f1("leis-de-newton"),
          f1("forcas-peso-normal-e-tracao"),
        ]),
        merge("dinamica", "Dinâmica", "Atrito, força elástica, força centrípeta e arraste.", [
          f1("atrito"),
          f1("forcas-elastica-centripeta-e-de-arraste"),
        ]),
      ],
    },
    {
      title: "Trabalho e Energia - Semana do Cálculo",
      symbol: "K",
      lessons: [
        merge("trabalho-e-tipos-de-energia", "Trabalho e Tipos de Energia", "Trabalho de uma força, energia cinética e energia potencial.", [
          f1("trabalho"),
          f1("energia-cinetica-e-potencial"),
        ]),
        merge("aplicacoes-de-energia", "Aplicações", "Conservação de energia e forças conservativas e não conservativas.", [
          f1("conservacao-de-energia"),
          f1("forcas-conservativas-e-nao-conservativas"),
        ]),
      ],
    },
  ];
}

/** Fluidos e Termodinâmica (Semana do Cálculo). */
export function fluidosETermodinamicaModules(find: FindLesson): Module[] {
  const { f2 } = pick(find);
  return [
    {
      title: "Fluidos - Semana do Cálculo",
      symbol: "ρ",
      lessons: [
        merge("hidrostatica", "Hidrostática", "Densidade, pressão, pressão hidrostática e empuxo.", [
          f2("introducao-aos-fluidos"),
          f2("pressao-hidrostatica-e-empuxo"),
        ]),
        f2("hidrodinamica"),
      ],
    },
    {
      title: "Temperatura e Calor - Semana do Cálculo",
      symbol: "T",
      lessons: [
        merge("temperatura", "Temperatura", "Escalas de temperatura, dilatação térmica e gases ideais.", [
          f2("escalas-de-temperatura-e-dilatacao-termica"),
          f2("gases-ideais"),
        ]),
        { ...f2("transferencia-de-calor"), title: "Calor" },
      ],
    },
    {
      title: "Termodinâmica - Semana do Cálculo",
      symbol: "Q",
      lessons: [
        merge("principios-da-termodinamica", "Princípios da Termodinâmica", "Primeira e segunda leis da termodinâmica.", [
          f2("primeira-lei-da-termodinamica"),
          f2("segunda-lei-da-termodinamica"),
        ]),
        { ...f2("maquinas-termicas"), title: "Ciclos e Máquinas Termodinâmicas" },
      ],
    },
  ];
}

/** Eletrostática, Circuitos e Eletromagnetismo (Semana do Cálculo). */
export function eletrostaticaCircuitosEletromagnetismoModules(find: FindLesson): Module[] {
  const { f3 } = pick(find);
  return [
    {
      title: "Eletrostática - Semana do Cálculo",
      symbol: "E⃗",
      lessons: [
        { ...f3("cargas-eletricas"), title: "Cargas e Forças" },
        merge("campo-eletrico-e-potencial-eletrico", "Campo Elétrico e Potencial Elétrico", "Campo de cargas pontuais e de corpos extensos, Lei de Gauss e potencial.", [
          f3("campo-eletrico-e-cargas-pontuais"),
          f3("campo-eletrico-e-corpos-extensos"),
          f3("lei-de-gauss"),
          f3("potencial-eletrico"),
        ]),
      ],
    },
    {
      title: "Circuitos - Semana do Cálculo",
      symbol: "i",
      lessons: [
        merge("corrente-eletrica-e-leis-de-ohm", "Corrente Elétrica e Leis de Ohm", "Corrente, resistência e lei de Ohm.", [
          f3("corrente-eletrica"),
          f3("resistencia-e-lei-de-ohm"),
        ]),
        merge("circuitos", "Circuitos", "Potência, força eletromotriz, associações, Kirchhoff e circuitos RC.", [
          f3("potencia-e-forca-eletromotriz"),
          f3("circuitos-i"),
          f3("circuitos-ii"),
        ]),
      ],
    },
    {
      title: "Eletromagnetismo - Semana do Cálculo",
      symbol: "B⃗",
      lessons: [
        merge("campo-e-forca-magnetica", "Campo e Força Magnética", "Força magnética, Biot-Savart e Ampère.", [
          f3("campo-e-forca-magnetica"),
          f3("lei-de-biot-savart"),
          f3("lei-de-ampere"),
        ]),
        merge("interacoes-eletromagneticas", "Interações Eletromagnéticas", "Leis de Faraday e de Lenz e indução.", [
          f3("lei-de-faraday-e-lei-de-lenz"),
          f3("inducao"),
        ]),
      ],
    },
  ];
}

/** Bases Físicas para Engenharia. */
export function basesFisicasModules(find: FindLesson): Module[] {
  const { f1, f2, f3, grandeza } = pick(find);
  return [
    { title: "Grandezas Físicas", symbol: "m", lessons: ["dimensoes-e-unidades", "algarismos-significativos"].map(grandeza) },
    {
      title: "Cinemática Retilínea",
      symbol: "g",
      lessons: ["velocidade-e-aceleracao", "movimento-retilineo-uniformemente-variado", "lancamento-horizontal-e-obliquo"].map(f1),
    },
    { title: "Cinemática Angular", symbol: "ω", lessons: [f1("movimento-circular-uniforme")] },
    { title: "Leis de Newton", symbol: "F⃗", lessons: ["leis-de-newton", "forcas-peso-normal-e-tracao", "atrito"].map(f1) },
    { title: "Energia", symbol: "K", lessons: ["energia-cinetica-e-potencial", "conservacao-de-energia", "trabalho"].map(f1) },
    { title: "Fluidos", symbol: "ρ", lessons: ["introducao-aos-fluidos", "pressao-hidrostatica-e-empuxo", "hidrodinamica"].map(f2) },
    { title: "Termodinâmica", symbol: "T", lessons: ["escalas-de-temperatura-e-dilatacao-termica", "transferencia-de-calor"].map(f2) },
    {
      title: "Eletricidade",
      symbol: "E⃗",
      lessons: ["cargas-eletricas", "campo-eletrico-e-cargas-pontuais", "campo-eletrico-e-corpos-extensos", "potencial-eletrico"].map(f3),
    },
    {
      title: "Circuitos Elétricos",
      symbol: "i",
      lessons: ["corrente-eletrica", "resistencia-e-lei-de-ohm", "potencia-e-forca-eletromotriz"].map(f3),
    },
  ];
}

/** Física Teórica Experimental I. */
export function fte1Modules(find: FindLesson): Module[] {
  const { f1 } = pick(find);
  return [
    { title: "Grandezas Físicas", symbol: "m", lessons: [f1("vetores")] },
    {
      title: "Cinemática Retilínea",
      symbol: "g",
      lessons: [
        "velocidade-e-aceleracao",
        "movimento-retilineo-uniformemente-variado",
        "movimento-em-duas-ou-tres-dimensoes",
        "lancamento-horizontal-e-obliquo",
      ].map(f1),
    },
    {
      title: "Leis de Newton",
      symbol: "F⃗",
      lessons: ["leis-de-newton", "forcas-peso-normal-e-tracao", "atrito", "forcas-elastica-centripeta-e-de-arraste"].map(f1),
    },
    {
      title: "Energia",
      symbol: "K",
      lessons: ["energia-cinetica-e-potencial", "conservacao-de-energia", "trabalho", "forcas-conservativas-e-nao-conservativas"].map(f1),
    },
    {
      title: "Sistemas de Partículas",
      symbol: "p⃗",
      lessons: ["momento-linear-e-impulso", "colisoes", "centro-de-massa"].map(f1),
    },
  ];
}

/** Física Teórica Experimental II. */
export function fte2Modules(find: FindLesson): Module[] {
  const { f2, f4 } = pick(find);
  return [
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
    {
      title: "Óptica Física",
      symbol: "a",
      lessons: ["interferencia", "interferencia-em-filmes-finos", "difracao", "difracao-por-multiplas-fendas", "redes-de-difracao"].map(f4),
    },
  ];
}

/** Física Teórica Experimental III. */
export function fte3Modules(find: FindLesson): Module[] {
  const { f3, f4 } = pick(find);
  return [
    {
      title: "Eletricidade",
      symbol: "E⃗",
      lessons: ["cargas-eletricas", "campo-eletrico-e-cargas-pontuais", "campo-eletrico-e-corpos-extensos", "lei-de-gauss", "potencial-eletrico"].map(f3),
    },
    {
      title: "Circuitos Elétricos",
      symbol: "i",
      lessons: ["corrente-eletrica", "resistencia-e-lei-de-ohm", "potencia-e-forca-eletromotriz", "circuitos-i"].map(f3),
    },
    {
      title: "Magnetismo",
      symbol: "B⃗",
      lessons: [
        "campo-e-forca-magnetica",
        "lei-de-biot-savart",
        "lei-de-ampere",
        "lei-de-faraday-e-lei-de-lenz",
        "inducao",
        "circuitos-ca",
      ].map(f3),
    },
    { title: "Ondas Eletromagnéticas e Luz", symbol: "c", lessons: [f4("introducao-a-ondas-eletromagneticas")] },
  ];
}
