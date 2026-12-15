import type { Module } from "../index";
import type { Lesson } from "../types";
import { calculo1aModules } from "../uff/calculo-1a";

import { conjuntos } from "./conjuntos";
import { integraisEPvi } from "./integrais-e-pvi";
import { somaDeRiemann } from "./soma-de-riemann";
import { teoremaDoValorMedio } from "./teorema-do-valor-medio";

/**
 * Cálculo I da UERJ, na divisão de aulas da UERJ (31 aulas em 5 blocos).
 * A maior parte vem das aulas da UFF (que seguem quase a mesma divisão) e
 * da UFRJ; Conjuntos, Teorema do Valor Médio, Soma de Riemann e Integrais e
 * Problema do Valor Inicial foram escritas para a UERJ (pasta uerj/).
 */
export function calculo1UerjModules(lessons: {
  /** aulas da UFRJ já com as explicações dos exercícios */
  ufrj: (courseSlug: string, lessonSlug: string) => Lesson;
  derivadas: Lesson;
  integrais: Lesson;
}): Module[] {
  const uff = calculo1aModules(lessons).flatMap((module) => module.lessons);
  const from = (slug: string, title?: string): Lesson => {
    const lesson = uff.find((item) => item.slug === slug);
    if (!lesson) throw new Error(`Aula uff-calculo-1a/${slug} não existe.`);
    return title ? { ...lesson, title } : lesson;
  };
  const c1 = (slug: string, title: string): Lesson => ({
    ...lessons.ufrj("ufrj-calculo-1", slug),
    title,
  });

  return [
    {
      title: "Pré-Cálculo",
      symbol: "f(x)",
      lessons: [
        conjuntos,
        from("polinomios"),
        from("trigonometria"),
        from("equacoes"),
        from("funcoes"),
        from("inequacoes"),
      ],
    },
    {
      title: "Limites",
      symbol: "∞",
      lessons: [
        from("introducao-aos-limites"),
        from("como-sair-de-indeterminacoes"),
        from("limites-fundamentais"),
        from("continuidade"),
        from("assintotas"),
      ],
    },
    {
      title: "Derivadas",
      symbol: "x'",
      lessons: [
        from("introducao-as-derivadas"),
        from("derivadas-de-funcoes"),
        from("tecnicas-de-derivacao", "Técnicas de Derivação"),
        from("derivadas-laterais-e-diferenciabilidade"),
        from("primitivas"),
      ],
    },
    {
      title: "Aplicação de Derivadas",
      symbol: "dx",
      lessons: [
        from("regra-de-lhopital", "Regra de L'Hospital"),
        from("reta-tangente"),
        from("taxa-de-variacao-e-taxas-relacionadas"),
        from("crescimento-e-decrescimento"),
        from("esboco-de-grafico"),
        from("otimizacao"),
        teoremaDoValorMedio,
        // aproximar uma função perto de um ponto pelo seu polinômio de Taylor
        from("serie-de-taylor-e-de-maclaurin", "Aproximação de Funções"),
      ],
    },
    {
      title: "Integrais",
      symbol: "∫",
      lessons: [
        from("introducao-a-integral"),
        from("teorema-fundamental-do-calculo"),
        from("metodos-de-integracao-parte-1", "Métodos de Integração - Parte I"),
        c1("tecnicas-de-integracao", "Métodos de Integração - Parte II"),
        c1("integrais-improprias", "Integrais Impróprias"),
        somaDeRiemann,
        integraisEPvi,
      ],
    },
  ];
}
