import type { Module } from "../index";
import type { Lesson } from "../types";

/**
 * Cálculo 1, Cálculo 2, Cálculo IIIA e Cálculo IIIB da UFES, na divisão de
 * aulas da UFES, montados só com aulas que já existem (UERJ, UFRJ, PUC-Rio e
 * CEFET/MG).
 */
type FindLesson = (courseSlug: string, lessonSlug: string) => Lesson;

const f = (find: FindLesson, course: string) => (slug: string) => find(course, slug);

const EDO1 = ["introducao-as-edos-de-1a-ordem", "edos-de-1a-ordem-classicas", "modelagens-de-edo-de-1a-ordem", "outras-edos-de-1a-ordem"];
const LAPLACE = [
  "calculo-de-transformadas-de-funcoes-1",
  "calculo-de-transformadas-de-funcoes-2",
  "transformadas-inversas",
  "transformadas-topicos-adicionais",
  "edo-com-transformada-de-laplace",
];
const SISTEMAS = ["introducao-aos-sistemas-de-edos", "sistema-de-edo-homogeneo", "sistema-de-edo-nao-homogeneo"];

function seriesEFourier(find: FindLesson): Module[] {
  const c4 = f(find, "ufrj-calculo-4");
  return [
    {
      title: "Sequências e Séries",
      symbol: "aₙ",
      lessons: ["introducao-as-series", "criterios-para-convergencia-de-series-parte-1", "criterios-para-convergencia-de-series-parte-2"].map(c4),
    },
    {
      title: "Série de Potência",
      symbol: "Σ",
      lessons: ["series-de-potencia", "serie-de-taylor-e-de-maclaurin", "solucoes-de-edos-por-series"].map(c4),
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
  ];
}

export function calculo1UfesModules(find: FindLesson, aproximacaoDeFuncoes: Lesson): Module[] {
  const c1 = f(find, "uerj-calculo-1");
  const c2 = f(find, "uerj-calculo-2");
  return [
    { title: "Pré-Cálculo", symbol: "f(x)", lessons: ["equacoes", "funcoes"].map(c1) },
    {
      title: "Limites",
      symbol: "∞",
      lessons: ["introducao-aos-limites", "como-sair-de-indeterminacoes", "limites-fundamentais", "continuidade", "assintotas"].map(c1),
    },
    {
      title: "Derivadas",
      symbol: "x'",
      lessons: ["introducao-as-derivadas", "derivadas-de-funcoes", "tecnicas-de-derivacao", "primitivas"].map(c1),
    },
    {
      title: "Aplicação de Derivadas",
      symbol: "dx",
      lessons: [
        ...[
          "regra-de-lhopital",
          "reta-tangente",
          "taxa-de-variacao-e-taxas-relacionadas",
          "crescimento-e-decrescimento",
          "esboco-de-grafico",
          "otimizacao",
          "teorema-do-valor-medio",
        ].map(c1),
        aproximacaoDeFuncoes,
      ],
    },
    {
      title: "Integrais",
      symbol: "∫",
      lessons: ["introducao-a-integral", "teorema-fundamental-do-calculo", "metodos-de-integracao-parte-1", "tecnicas-de-integracao"].map(c1),
    },
    {
      title: "Aplicação de Integrais",
      symbol: "∫dV",
      lessons: [...["calculo-de-areas", "calculo-de-volumes"].map(c2), find("puc-rio-calculo-b-mat1158", "aplicacoes-da-integral")],
    },
  ];
}

export function calculo2UfesModules(find: FindLesson): Module[] {
  const c2 = f(find, "uerj-calculo-2");
  const c3 = f(find, "uerj-calculo-3");
  return [
    {
      title: "Integrais",
      symbol: "∫",
      lessons: ["introducao-a-integral", "metodos-de-integracao-parte-1", "tecnicas-de-integracao", "integrais-improprias"].map(c2),
    },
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
        "pontos-criticos-de-funcoes-de-varias-variaveis",
        "maximo-e-minimo-globais-de-funcoes-de-varias-variaveis",
        "multiplicadores-de-lagrange",
      ].map(c2),
    },
    {
      title: "Integrais Duplas",
      symbol: "∬",
      lessons: [
        "introducao-as-integrais-duplas",
        "metodos-de-resolucao-de-integrais-duplas-parte-1",
        "metodos-de-resolucao-de-integrais-duplas-parte-2",
        "aplicacoes-de-integrais-duplas",
      ].map(c3),
    },
    { title: "Integrais Triplas", symbol: "∭", lessons: ["introducao-as-integrais-triplas", "metodos-de-resolucao-de-integrais-triplas"].map(c3) },
    {
      title: "Integrais de Linha",
      symbol: "∮",
      lessons: ["parametrizacao-de-curvas-para-integrais-de-linha", "integral-de-linha-caso-escalar", "aplicacao-da-integral-de-linha"].map(c3),
    },
    {
      title: "Integrais de Superfície",
      symbol: "∯",
      lessons: ["parametrizacao-de-superficies", "integral-de-superficie-metodo-direto", "aplicacao-de-integrais-de-superficie"].map(c3),
    },
  ];
}

export function calculo3aUfesModules(find: FindLesson): Module[] {
  const c3 = f(find, "uerj-calculo-3");
  const edo = f(find, "uerj-equacoes-diferenciais");
  return [
    {
      title: "Integrais de Linha",
      symbol: "∮",
      lessons: ["parametrizacao-de-curvas-para-integrais-de-linha", "integral-de-linha-caso-vetorial", "teorema-de-green", "campo-conservativo"].map(c3),
    },
    {
      title: "Integrais de Superfície",
      symbol: "∯",
      lessons: ["parametrizacao-de-superficies", "integral-de-superficie-metodo-direto", "teorema-de-stokes", "teorema-de-gauss"].map(c3),
    },
    { title: "EDO de 1ª Ordem", symbol: "y'", lessons: EDO1.map(edo) },
    {
      title: "EDO de 2ª Ordem",
      symbol: "y''",
      lessons: ["edo-de-2a-ordem-homogenea", "edo-de-2a-ordem-nao-homogenea", "edo-de-2a-ordem-conceitos-adicionais", "edo-de-ordem-superior"].map(edo),
    },
    { title: "Sistema de EDO", symbol: "x'", lessons: SISTEMAS.map(edo) },
    { title: "Transformada de Laplace", symbol: "ℒ", lessons: LAPLACE.map(edo) },
    ...seriesEFourier(find),
  ];
}

export function calculo3bUfesModules(find: FindLesson): Module[] {
  const edo = f(find, "uerj-equacoes-diferenciais");
  return [
    { title: "EDO de 1ª Ordem", symbol: "y'", lessons: EDO1.map(edo) },
    {
      title: "EDO de 2ª Ordem",
      symbol: "y''",
      lessons: ["edo-de-2a-ordem-homogenea", "edo-de-2a-ordem-nao-homogenea", "edo-de-ordem-superior"].map(edo),
    },
    { title: "Transformada de Laplace", symbol: "ℒ", lessons: LAPLACE.map(edo) },
    { title: "Sistema de EDO", symbol: "x'", lessons: SISTEMAS.map(edo) },
    ...seriesEFourier(find),
  ];
}
