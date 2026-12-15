import type { Course, Module } from "../index";
import type { Lesson } from "../types";

import {
  energiaEmOrbitas,
  forcaECampoGravitacional,
  leisDeKepler,
  orbitasCirculares,
} from "./gravitacao";

/**
 * Física 1, 2 e 3 da UFRRJ, na divisão de aulas da UFRRJ, montadas com as
 * aulas de Física da UFRJ e da UERJ. Só o bloco de Gravitação foi escrito
 * para a UFRRJ.
 */
type UfrjLesson = (courseSlug: string, lessonSlug: string) => Lesson;


export function fisica1UfrrjModules(uerjFisica1: Course, ufrj: UfrjLesson): Module[] {
  return uerjFisica1.modules.map((module, index) => {
    // Grandezas: sem Algarismos Significativos
    if (index === 0) {
      return { ...module, lessons: module.lessons.filter((l) => l.slug !== "algarismos-significativos") };
    }
    // Cinemática Retilínea termina com Movimento Relativo
    if (index === 1) {
      return { ...module, lessons: [...module.lessons, ufrj("ufrj-fisica-1", "movimento-relativo")] };
    }
    return module;
  });
}

export function fisica2UfrrjModules(ufrj: UfrjLesson): Module[] {
  const f2 = (slug: string) => ufrj("ufrj-fisica-2", slug);
  return [
    {
      title: "Gravitação",
      symbol: "G",
      lessons: [forcaECampoGravitacional, orbitasCirculares, energiaEmOrbitas, leisDeKepler],
    },
    {
      title: "MHS e MHA",
      symbol: "x(t)",
      lessons: [
        f2("introducao-ao-mhs"),
        f2("oscilador-massa-mola"),
        f2("energia-no-mhs"),
        f2("pendulos"),
        f2("mha-e-oscilacoes-forcadas"),
      ],
    },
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
      title: "Ondas",
      symbol: "λ",
      lessons: [
        f2("introducao-a-ondas"),
        f2("ondas-e-pulsos-na-corda"),
        f2("interferencia-de-ondas-transversais"),
        f2("ondas-sonoras"),
        f2("tubos-sonoros-e-batimentos"),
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

export function fisica3UfrrjModules(uerjFisica3: Course, ufrj: UfrjLesson): Module[] {
  return [
    ...uerjFisica3.modules,
    {
      title: "Ondas Eletromagnéticas e Luz",
      symbol: "c",
      lessons: [ufrj("ufrj-fisica-4", "introducao-a-ondas-eletromagneticas")],
    },
  ];
}

