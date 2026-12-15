import type { Module } from "../index";
import type { Lesson } from "../types";

import {
  continuidadeDeVariasVariaveis,
  funcoesDeTresVariaveis,
  limitesTecnicasDeResolucao,
} from "./calculo-2-varias-variaveis-a";
import {
  diferenciabilidade,
  retaNormal,
  retaTangenteVariasVariaveis,
} from "./calculo-2-varias-variaveis-b";
import {
  aplicacaoDeIntegraisTriplas,
  aproximacaoDeVariasVariaveis,
  maximoEMinimoGlobais,
} from "./calculo-2-varias-variaveis-c";

/**
 * Cálculo II da UERJ, na divisão de aulas da UERJ (35 aulas em 7 blocos).
 * Integrais vêm do Cálculo I da UERJ; aplicações de integrais, funções de
 * várias variáveis e integrais duplas e triplas, das aulas da UFF; funções
 * vetoriais, da UFRJ. As 9 aulas que não existiam foram escritas para a UERJ
 * (arquivos calculo-2-*.ts desta pasta).
 */
export function calculo2UerjModules(lessons: {
  /** aula do Cálculo I da UERJ */
  uerj1: (lessonSlug: string) => Lesson;
  /** aula de um curso da UFF */
  uff: (courseSlug: string, lessonSlug: string) => Lesson;
  /** aulas da UFRJ já com as explicações dos exercícios */
  ufrj: (courseSlug: string, lessonSlug: string) => Lesson;
}): Module[] {
  const { uerj1 } = lessons;
  const named = (lesson: Lesson, title?: string): Lesson =>
    title ? { ...lesson, title } : lesson;
  const uff2a = (slug: string, title?: string) => named(lessons.uff("uff-calculo-2a", slug), title);
  const uff2b = (slug: string, title?: string) => named(lessons.uff("uff-calculo-2b", slug), title);
  const uff3a = (slug: string, title?: string) => named(lessons.uff("uff-calculo-3a", slug), title);

  return [
    {
      title: "Integrais",
      symbol: "∫",
      lessons: [
        uerj1("introducao-a-integral"),
        uerj1("teorema-fundamental-do-calculo"),
        uerj1("metodos-de-integracao-parte-1"),
        uerj1("tecnicas-de-integracao"),
        uerj1("integrais-improprias"),
        uerj1("soma-de-riemann"),
        uerj1("integrais-e-problema-do-valor-inicial"),
      ],
    },
    {
      title: "Aplicação de Integrais",
      symbol: "∫dV",
      lessons: [
        uff2a("calculo-de-areas"),
        uff2a("calculo-de-volumes"),
        uff2a("comprimento-de-arco"),
      ],
    },
    {
      title: "Funções de Várias Variáveis",
      symbol: "(x,y)",
      lessons: [
        uff2b("introducao-as-funcoes-de-varias-variaveis"),
        uff2b("funcoes-de-duas-variaveis"),
        funcoesDeTresVariaveis,
        uff2b("limite-de-funcoes-de-varias-variaveis"),
        limitesTecnicasDeResolucao,
        continuidadeDeVariasVariaveis,
        uff2b("derivadas-parciais-e-vetor-gradiente"),
        diferenciabilidade,
        uff2b("regra-da-cadeia"),
        uff2b("plano-tangente"),
        retaTangenteVariasVariaveis,
        retaNormal,
        uff2b("derivadas-direcionais"),
        uff2b("pontos-criticos-de-funcoes-de-varias-variaveis"),
        maximoEMinimoGlobais,
        uff2b("multiplicadores-de-lagrange"),
        aproximacaoDeVariasVariaveis,
      ],
    },
    {
      title: "Integrais Duplas",
      symbol: "∬",
      lessons: [
        uff3a("introducao-as-integrais-duplas"),
        uff3a("metodos-de-resolucao-de-integrais-duplas-parte-1"),
        uff3a("metodos-de-resolucao-de-integrais-duplas-parte-2"),
        uff3a("aplicacoes-de-integrais-duplas"),
      ],
    },
    {
      title: "Integrais Triplas",
      symbol: "∭",
      lessons: [
        uff3a("introducao-as-integrais-triplas"),
        uff3a("metodos-de-resolucao-de-integrais-triplas"),
        aplicacaoDeIntegraisTriplas,
      ],
    },
    {
      title: "Funções Vetoriais",
      symbol: "r(t)",
      lessons: [
        named(
          lessons.ufrj("ufrj-calculo-3", "parametrizacao-de-curvas"),
          "Introdução às Funções Vetoriais",
        ),
      ],
    },
  ];
}
