import type { Course, Module } from "../index";
import type { Lesson } from "../types";

import { logica } from "./logica";

/**
 * Cálculo 1, 2 e 3 da UFRRJ, na divisão de aulas da UFRRJ, montados com as aulas
 * da UERJ e da UFF (que seguem quase a mesma divisão). Só Lógica foi escrita
 * para a UFRRJ.
 */
type FindLesson = (courseSlug: string, lessonSlug: string) => Lesson;

export function calculo1UfrrjModules(uerjCalculo1: Course, find: FindLesson): Module[] {
  return [
    ...uerjCalculo1.modules.map((module, index) =>
      // Pré-Cálculo da UFRRJ começa com Lógica
      index === 0 ? { ...module, lessons: [logica, ...module.lessons] } : module,
    ),
    {
      title: "Aplicação de Integrais",
      symbol: "∫dV",
      lessons: [find("uff-calculo-2a", "calculo-de-areas")],
    },
  ];
}

export function calculo2UfrrjModules(find: FindLesson): Module[] {
  const uerj1 = (slug: string) => find("uerj-calculo-1", slug);
  const uerj2 = (slug: string) => find("uerj-calculo-2", slug);
  const edo = (slug: string) => find("uerj-equacoes-diferenciais", slug);

  return [
    {
      title: "Aplicação de Integrais",
      symbol: "∫dV",
      lessons: [uerj2("calculo-de-areas"), uerj2("calculo-de-volumes")],
    },
    {
      title: "Integrais",
      symbol: "∫",
      lessons: [uerj1("introducao-a-integral"), uerj1("integrais-improprias")],
    },
    {
      title: "EDO de 1ª Ordem",
      symbol: "y'",
      lessons: [
        edo("introducao-as-edos-de-1a-ordem"),
        edo("edos-de-1a-ordem-classicas"),
        edo("modelagens-de-edo-de-1a-ordem"),
      ],
    },
    {
      title: "EDO de 2ª Ordem",
      symbol: "y''",
      lessons: [
        edo("edo-de-2a-ordem-homogenea"),
        edo("edo-de-2a-ordem-nao-homogenea"),
        edo("edo-de-2a-ordem-conceitos-adicionais"),
        edo("aplicacao-de-edo-de-segunda-ordem"),
      ],
    },
    {
      title: "Curvas e Superfícies",
      symbol: "r(t)",
      lessons: [
        find("uerj-calculo-3", "conicas"),
        find("uerj-calculo-3", "superficies-planos-cilindros-e-quadricas"),
      ],
    },
    {
      title: "Funções de Várias Variáveis",
      symbol: "(x,y)",
      lessons: [
        uerj2("introducao-as-funcoes-de-varias-variaveis"),
        uerj2("funcoes-de-duas-variaveis"),
        uerj2("funcoes-de-tres-variaveis"),
        uerj2("limite-de-funcoes-de-varias-variaveis"),
        uerj2("continuidade-de-funcoes-de-varias-variaveis"),
        uerj2("derivadas-parciais-e-vetor-gradiente"),
        uerj2("regra-da-cadeia"),
        uerj2("plano-tangente"),
        uerj2("reta-tangente-varias-variaveis"),
        uerj2("reta-normal"),
        uerj2("derivadas-direcionais"),
      ],
    },
  ];
}

export function calculo3UfrrjModules(find: FindLesson): Module[] {
  const c3 = (slug: string) => find("uerj-calculo-3", slug);
  return [
    {
      title: "Integrais Duplas",
      symbol: "∬",
      lessons: [
        c3("introducao-as-integrais-duplas"),
        c3("metodos-de-resolucao-de-integrais-duplas-parte-1"),
        c3("metodos-de-resolucao-de-integrais-duplas-parte-2"),
        c3("aplicacoes-de-integrais-duplas"),
      ],
    },
    {
      title: "Integrais Triplas",
      symbol: "∭",
      lessons: [
        c3("introducao-as-integrais-triplas"),
        c3("metodos-de-resolucao-de-integrais-triplas"),
        c3("aplicacao-de-integrais-triplas"),
      ],
    },
    {
      title: "Integrais de Linha",
      symbol: "∮",
      lessons: [
        c3("parametrizacao-de-curvas"),
        c3("integral-de-linha-caso-vetorial"),
        c3("teorema-de-green"),
        c3("campo-conservativo"),
      ],
    },
    {
      title: "Integrais de Superfície",
      symbol: "∯",
      lessons: [
        c3("parametrizacao-de-superficies"),
        c3("integral-de-superficie-metodo-direto"),
        c3("teorema-de-stokes"),
        c3("teorema-de-gauss"),
      ],
    },
  ];
}
