import type { Module } from "../index";
import type { Lesson } from "../types";

import { fourierTopicosAvancados, taylorTresVariaveis } from "./novas";

/**
 * Cálculo 1 a 4 da USP, na divisão de aulas da USP, montados com aulas que
 * já existem (UERJ e UFRJ). Taylor de Três Variáveis e Fourier - Tópicos
 * Avançados foram escritas para a USP.
 */
type FindLesson = (courseSlug: string, lessonSlug: string) => Lesson;

function pick(find: FindLesson) {
  return {
    c1: (slug: string) => find("uerj-calculo-1", slug),
    c2: (slug: string) => find("uerj-calculo-2", slug),
    c3: (slug: string) => find("uerj-calculo-3", slug),
    edo: (slug: string) => find("uerj-equacoes-diferenciais", slug),
    c4: (slug: string) => find("ufrj-calculo-4", slug),
  };
}

const TAYLOR = { title: "Polinômio de Taylor", symbol: "Pₙ" };

export function calculo1UspModules(find: FindLesson): Module[] {
  const { c1, c2, edo } = pick(find);
  return [
    {
      title: "Limites",
      symbol: "∞",
      lessons: ["introducao-aos-limites", "como-sair-de-indeterminacoes", "limites-fundamentais", "continuidade", "assintotas"].map(c1),
    },
    {
      title: "Derivadas",
      symbol: "x'",
      lessons: ["introducao-as-derivadas", "derivadas-de-funcoes", "tecnicas-de-derivacao", "derivadas-laterais-e-diferenciabilidade", "primitivas"].map(c1),
    },
    {
      title: "Aplicação de Derivadas",
      symbol: "dx",
      lessons: [
        "regra-de-lhopital",
        "reta-tangente",
        "taxa-de-variacao-e-taxas-relacionadas",
        "crescimento-e-decrescimento",
        "esboco-de-grafico",
        "otimizacao",
        "teorema-do-valor-medio",
      ].map(c1),
    },
    {
      title: "Integrais",
      symbol: "∫",
      lessons: ["introducao-a-integral", "teorema-fundamental-do-calculo", "metodos-de-integracao-parte-1", "tecnicas-de-integracao", "integrais-improprias"].map(c1),
    },
    {
      title: "Aplicação de Integrais",
      symbol: "∫dV",
      lessons: ["calculo-de-areas", "calculo-de-volumes", "comprimento-de-arco"].map(c2),
    },
    {
      ...TAYLOR,
      lessons: [{ ...c1("serie-de-taylor-e-de-maclaurin"), title: "Polinômio de Taylor de Uma Variável" }],
    },
    {
      title: "EDO de 1ª Ordem",
      symbol: "y'",
      lessons: ["introducao-as-edos-de-1a-ordem", "edos-de-1a-ordem-classicas"].map(edo),
    },
  ];
}

export function calculo2UspModules(find: FindLesson): Module[] {
  const { c2, c3 } = pick(find);
  return [
    {
      title: "Curvas e Superfícies",
      symbol: "r(t)",
      lessons: [
        "conicas",
        "superficies-planos-cilindros-e-quadricas",
        "introducao-as-curvas",
        "parametrizacao-de-curvas",
        "aplicacoes-de-parametrizacao-de-curvas",
        "derivada-de-vetores-e-aplicacoes",
        "retas-e-planos-relativos-as-curvas",
      ].map(c3),
    },
    {
      title: "Funções de Várias Variáveis",
      symbol: "(x,y)",
      lessons: [
        "funcoes-de-duas-variaveis",
        "limite-de-funcoes-de-varias-variaveis",
        "limites-tecnicas-de-resolucao",
        "continuidade-de-funcoes-de-varias-variaveis",
        "derivadas-parciais-e-vetor-gradiente",
        "diferenciabilidade",
        "regra-da-cadeia",
        "plano-tangente",
        "reta-tangente-varias-variaveis",
        "reta-normal",
        "derivadas-direcionais",
        "pontos-criticos-de-funcoes-de-varias-variaveis",
        "maximo-e-minimo-globais-de-funcoes-de-varias-variaveis",
        "multiplicadores-de-lagrange",
      ].map(c2),
    },
    {
      ...TAYLOR,
      lessons: [
        { ...c2("aproximacao-de-funcoes-de-varias-variaveis"), title: "Polinômio de Taylor de Duas Variáveis" },
        taylorTresVariaveis,
      ],
    },
  ];
}

export function calculo3UspModules(find: FindLesson): Module[] {
  const { c3 } = pick(find);
  return [
    {
      title: "Integrais Duplas",
      symbol: "∬",
      lessons: [
        "introducao-as-integrais-duplas",
        "metodos-de-resolucao-de-integrais-duplas-parte-1",
        "metodos-de-resolucao-de-integrais-duplas-parte-2",
      ].map(c3),
    },
    {
      title: "Integrais Triplas",
      symbol: "∭",
      lessons: ["introducao-as-integrais-triplas", "metodos-de-resolucao-de-integrais-triplas", "aplicacao-de-integrais-triplas"].map(c3),
    },
    {
      title: "Integrais de Linha",
      symbol: "∮",
      lessons: ["integral-de-linha-caso-escalar", "integral-de-linha-caso-vetorial", "teorema-de-green", "campo-conservativo"].map(c3),
    },
    {
      title: "Integrais de Superfície",
      symbol: "∯",
      lessons: [
        "parametrizacao-de-superficies",
        "integral-de-superficie-metodo-direto",
        "teorema-de-stokes",
        "teorema-de-gauss",
        "aplicacao-de-integrais-de-superficie",
      ].map(c3),
    },
  ];
}

export function calculo4UspModules(find: FindLesson): Module[] {
  const { edo, c4 } = pick(find);
  return [
    {
      title: "EDO de 1ª Ordem",
      symbol: "y'",
      lessons: ["introducao-as-edos-de-1a-ordem", "edos-de-1a-ordem-classicas"].map(edo),
    },
    {
      title: "EDO de 2ª Ordem",
      symbol: "y''",
      lessons: [
        "edo-de-2a-ordem-homogenea",
        "edo-de-2a-ordem-nao-homogenea",
        "edo-de-2a-ordem-conceitos-adicionais",
        "edo-de-ordem-superior",
        "aplicacao-de-edo-de-segunda-ordem",
      ].map(edo),
    },
    {
      title: "Sequências e Séries",
      symbol: "aₙ",
      lessons: [
        "calculo-do-limite-de-uma-sequencia",
        "introducao-as-series",
        "criterios-para-convergencia-de-series-parte-1",
        "criterios-para-convergencia-de-series-parte-2",
      ].map(c4),
    },
    {
      title: "Série de Potência",
      symbol: "Σ",
      lessons: ["series-de-potencia", "serie-de-taylor-e-de-maclaurin", "solucoes-de-edos-por-series"].map(c4),
    },
    {
      title: "Série de Fourier e EDP",
      symbol: "uₓₓ",
      lessons: [c4("serie-de-fourier"), fourierTopicosAvancados],
    },
  ];
}
