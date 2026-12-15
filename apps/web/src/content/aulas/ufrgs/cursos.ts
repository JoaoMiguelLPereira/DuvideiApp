import type { Module } from "../index";
import type { Lesson } from "../types";

/**
 * Cálculo e Geometria Analítica I e II, Equações Diferenciais e Cálculo IIA da
 * UFRGS, na divisão de aulas da UFRGS, montados só com aulas que já existem
 * (UERJ e UFRJ).
 */
type FindLesson = (courseSlug: string, lessonSlug: string) => Lesson;

const f = (find: FindLesson, course: string) => (slug: string) => find(course, slug);

const DUPLAS = [
  "introducao-as-integrais-duplas",
  "metodos-de-resolucao-de-integrais-duplas-parte-1",
  "metodos-de-resolucao-de-integrais-duplas-parte-2",
  "aplicacoes-de-integrais-duplas",
];
const POTENCIA = ["series-de-potencia", "serie-de-taylor-e-de-maclaurin"];

export function cga1UfrgsModules(find: FindLesson): Module[] {
  const c1 = f(find, "uerj-calculo-1");
  return [
    {
      title: "Limites",
      symbol: "∞",
      lessons: ["introducao-aos-limites", "como-sair-de-indeterminacoes", "limites-fundamentais", "continuidade", "assintotas"].map(c1),
    },
    { title: "Derivadas", symbol: "x'", lessons: ["introducao-as-derivadas", "derivadas-de-funcoes", "tecnicas-de-derivacao"].map(c1) },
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
      ].map(c1),
    },
    {
      title: "Integrais",
      symbol: "∫",
      lessons: ["introducao-a-integral", "teorema-fundamental-do-calculo", "metodos-de-integracao-parte-1", "tecnicas-de-integracao", "integrais-improprias"].map(c1),
    },
    { title: "Aplicação de Integrais", symbol: "∫dV", lessons: ["calculo-de-areas", "calculo-de-volumes"].map(f(find, "uerj-calculo-2")) },
  ];
}

export function cga2UfrgsModules(find: FindLesson): Module[] {
  const c2 = f(find, "uerj-calculo-2");
  const c3 = f(find, "uerj-calculo-3");
  const c4 = f(find, "ufrj-calculo-4");
  return [
    {
      title: "Funções de Várias Variáveis",
      symbol: "(x,y)",
      lessons: [
        "funcoes-de-duas-variaveis",
        "funcoes-de-tres-variaveis",
        "derivadas-parciais-e-vetor-gradiente",
        "regra-da-cadeia",
        "plano-tangente",
        "derivadas-direcionais",
        "maximo-e-minimo-globais-de-funcoes-de-varias-variaveis",
        "multiplicadores-de-lagrange",
      ].map(c2),
    },
    { title: "Integrais Duplas", symbol: "∬", lessons: DUPLAS.map(c3) },
    { title: "Integrais Triplas", symbol: "∭", lessons: ["introducao-as-integrais-triplas", "metodos-de-resolucao-de-integrais-triplas"].map(c3) },
    {
      title: "Sequências e Séries",
      symbol: "aₙ",
      lessons: ["introducao-as-series", "criterios-para-convergencia-de-series-parte-1", "criterios-para-convergencia-de-series-parte-2"].map(c4),
    },
    { title: "Série de Potência", symbol: "Σ", lessons: POTENCIA.map(c4) },
  ];
}

export function edoUfrgsModules(find: FindLesson): Module[] {
  const edo = f(find, "uerj-equacoes-diferenciais");
  const c4 = f(find, "ufrj-calculo-4");
  return [
    {
      title: "EDO de 1ª Ordem",
      symbol: "y'",
      lessons: ["introducao-as-edos-de-1a-ordem", "edos-de-1a-ordem-classicas", "modelagens-de-edo-de-1a-ordem", "outras-edos-de-1a-ordem"].map(edo),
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
      title: "Sistema de EDO",
      symbol: "x'",
      lessons: ["introducao-aos-sistemas-de-edos", "sistema-de-edo-homogeneo", "sistema-de-edo-nao-homogeneo"].map(edo),
    },
    {
      title: "Série de Fourier e EDP",
      symbol: "uₓₓ",
      lessons: [
        c4("serie-de-fourier"),
        c4("problema-de-valor-de-contorno"),
        c4("edp-equacoes-do-calor"),
        { ...c4("edp-equacao-da-onda"), title: "EDP - Equações da Onda" },
        c4("edp-equacao-de-laplace"),
      ],
    },
    { title: "Série de Potência", symbol: "Σ", lessons: [...POTENCIA, "solucoes-de-edos-por-series"].map(c4) },
  ];
}

export function calculo2aUfrgsModules(find: FindLesson): Module[] {
  const c2 = f(find, "uerj-calculo-2");
  const c3 = f(find, "uerj-calculo-3");
  const c4 = f(find, "ufrj-calculo-4");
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
        "integral-de-vetores-e-aplicacoes",
        "retas-e-planos-relativos-as-curvas",
      ].map(c3),
    },
    {
      title: "Funções de Várias Variáveis",
      symbol: "(x,y)",
      lessons: [
        "introducao-as-funcoes-de-varias-variaveis",
        "funcoes-de-duas-variaveis",
        "funcoes-de-tres-variaveis",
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
        "aproximacao-de-funcoes-de-varias-variaveis",
      ].map(c2),
    },
    { title: "Integrais Duplas", symbol: "∬", lessons: DUPLAS.map(c3) },
    {
      title: "Integrais Triplas",
      symbol: "∭",
      lessons: ["introducao-as-integrais-triplas", "metodos-de-resolucao-de-integrais-triplas", "aplicacao-de-integrais-triplas"].map(c3),
    },
    {
      title: "Integrais de Linha",
      symbol: "∮",
      lessons: ["parametrizacao-de-curvas-para-integrais-de-linha", "integral-de-linha-caso-vetorial", "teorema-de-green", "campo-conservativo"].map(c3),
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
    { title: "Série de Potência", symbol: "Σ", lessons: POTENCIA.map(c4) },
  ];
}
