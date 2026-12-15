import type { Module } from "../index";
import type { Lesson } from "../types";

import { aplicacoesDaIntegral } from "./aplicacoes-da-integral";

/**
 * Matérias de cálculo da PUC-Rio, na divisão de aulas da PUC-Rio, montadas
 * com aulas que já existem (UERJ, UFRRJ e UFRJ). Só Aplicações da Integral
 * (Cálculo B) foi escrita para a PUC-Rio.
 */
type FindLesson = (courseSlug: string, lessonSlug: string) => Lesson;

function pick(find: FindLesson) {
  return {
    c1: (slug: string) => find("uerj-calculo-1", slug),
    c2: (slug: string) => find("uerj-calculo-2", slug),
    c3: (slug: string) => find("uerj-calculo-3", slug),
    edo: (slug: string) => find("uerj-equacoes-diferenciais", slug),
    c4: (slug: string) => find("ufrj-calculo-4", slug),
    logica: find("ufrrj-calculo-1", "logica"),
  };
}

const PRE = { title: "Pré-Cálculo", symbol: "f(x)" };
const LIM = { title: "Limites", symbol: "∞" };
const DER = { title: "Derivadas", symbol: "x'" };
const APD = { title: "Aplicação de Derivadas", symbol: "dx" };
const INT = { title: "Integrais", symbol: "∫" };
const API = { title: "Aplicação de Integrais", symbol: "∫dV" };
const CUR = { title: "Curvas e Superfícies", symbol: "r(t)" };
const FVV = { title: "Funções de Várias Variáveis", symbol: "(x,y)" };
const DUP = { title: "Integrais Duplas", symbol: "∬" };
const TRI = { title: "Integrais Triplas", symbol: "∭" };

/** Cálculo B (MAT1158). */
export function calculoBModules(find: FindLesson): Module[] {
  const { c1, c2, edo, logica } = pick(find);
  return [
    { ...PRE, lessons: [logica, ...["conjuntos", "polinomios", "trigonometria", "equacoes", "funcoes"].map(c1)] },
    { ...LIM, lessons: ["introducao-aos-limites", "como-sair-de-indeterminacoes", "limites-fundamentais", "assintotas"].map(c1) },
    { ...DER, lessons: ["introducao-as-derivadas", "derivadas-de-funcoes", "tecnicas-de-derivacao"].map(c1) },
    { ...APD, lessons: ["regra-de-lhopital", "reta-tangente", "crescimento-e-decrescimento", "esboco-de-grafico"].map(c1) },
    {
      ...INT,
      lessons: [
        "introducao-a-integral",
        "teorema-fundamental-do-calculo",
        "metodos-de-integracao-parte-1",
        "tecnicas-de-integracao",
        "integrais-improprias",
        "soma-de-riemann",
      ].map(c1),
    },
    { ...API, lessons: [...["calculo-de-areas", "calculo-de-volumes", "comprimento-de-arco"].map(c2), aplicacoesDaIntegral] },
    {
      title: "EDO de 1ª Ordem",
      symbol: "y'",
      lessons: ["edos-de-1a-ordem-classicas", "modelagens-de-edo-de-1a-ordem"].map(edo),
    },
  ];
}

/** Cálculo 1 (MAT1161). */
export function calculo1Modules(find: FindLesson): Module[] {
  const { c1, c2, logica } = pick(find);
  return [
    {
      ...PRE,
      lessons: [logica, ...["conjuntos", "polinomios", "trigonometria", "equacoes", "funcoes", "inequacoes"].map(c1)],
    },
    {
      ...LIM,
      lessons: ["introducao-aos-limites", "como-sair-de-indeterminacoes", "limites-fundamentais", "continuidade", "assintotas"].map(c1),
    },
    {
      ...DER,
      lessons: ["introducao-as-derivadas", "derivadas-de-funcoes", "tecnicas-de-derivacao", "derivadas-laterais-e-diferenciabilidade"].map(c1),
    },
    {
      ...APD,
      lessons: ["regra-de-lhopital", "reta-tangente", "crescimento-e-decrescimento", "esboco-de-grafico", "otimizacao"].map(c1),
    },
    {
      ...INT,
      lessons: [
        "introducao-a-integral",
        "teorema-fundamental-do-calculo",
        "metodos-de-integracao-parte-1",
        "tecnicas-de-integracao",
        "integrais-improprias",
      ].map(c1),
    },
    { ...API, lessons: ["calculo-de-areas", "calculo-de-volumes"].map(c2) },
  ];
}

/** Cálculo 2 (MAT1162). */
export function calculo2Modules(find: FindLesson): Module[] {
  const { c2, c3 } = pick(find);
  return [
    {
      ...CUR,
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
      ...FVV,
      lessons: [
        "introducao-as-funcoes-de-varias-variaveis",
        "funcoes-de-duas-variaveis",
        "funcoes-de-tres-variaveis",
        "derivadas-parciais-e-vetor-gradiente",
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
    {
      ...DUP,
      lessons: [
        "introducao-as-integrais-duplas",
        "metodos-de-resolucao-de-integrais-duplas-parte-1",
        "metodos-de-resolucao-de-integrais-duplas-parte-2",
        "aplicacoes-de-integrais-duplas",
      ].map(c3),
    },
    {
      ...TRI,
      lessons: [
        "introducao-as-integrais-triplas",
        "metodos-de-resolucao-de-integrais-triplas",
        "aplicacao-de-integrais-triplas",
      ].map(c3),
    },
  ];
}

/** Cálculo 3 (MAT1163). */
export function calculo3Modules(find: FindLesson): Module[] {
  const { c2, c3 } = pick(find);
  return [
    {
      title: "Funções Vetoriais",
      symbol: "F⃗",
      lessons: ["introducao-as-funcoes-vetoriais", "derivadas-de-funcoes-vetoriais"].map(c3),
    },
    {
      ...FVV,
      lessons: [
        "introducao-as-funcoes-de-varias-variaveis",
        "derivadas-parciais-e-vetor-gradiente",
        "regra-da-cadeia",
        "plano-tangente",
        "aproximacao-de-funcoes-de-varias-variaveis",
      ].map(c2),
    },
    {
      ...DUP,
      lessons: [
        "introducao-as-integrais-duplas",
        "metodos-de-resolucao-de-integrais-duplas-parte-1",
        "metodos-de-resolucao-de-integrais-duplas-parte-2",
        "aplicacoes-de-integrais-duplas",
      ].map(c3),
    },
    { ...TRI, lessons: ["introducao-as-integrais-triplas", "metodos-de-resolucao-de-integrais-triplas"].map(c3) },
    {
      title: "Integrais de Linha",
      symbol: "∮",
      lessons: [
        "parametrizacao-de-curvas",
        "integral-de-linha-caso-escalar",
        "integral-de-linha-caso-vetorial",
        "teorema-de-green",
        "campo-conservativo",
        "aplicacao-da-integral-de-linha",
      ].map(c3),
    },
    { ...CUR, lessons: [c3("conicas")] },
    {
      title: "Integrais de Superfície",
      symbol: "∯",
      lessons: [
        "parametrizacao-de-superficies",
        "integral-de-superficie-metodo-direto",
        "teorema-de-stokes",
        "teorema-de-gauss",
      ].map(c3),
    },
  ];
}

/** Cálculo 4 (MAT1154). */
export function calculo4Modules(find: FindLesson): Module[] {
  const { c4, edo } = pick(find);
  return [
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
      title: "EDO de 1ª Ordem",
      symbol: "y'",
      lessons: [
        "introducao-as-edos-de-1a-ordem",
        "edos-de-1a-ordem-classicas",
        "modelagens-de-edo-de-1a-ordem",
        "outras-edos-de-1a-ordem",
        "aplicacao-de-edos-de-1a-ordem",
      ].map(edo),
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
      lessons: [
        "introducao-aos-sistemas-de-edos",
        "sistema-de-edo-homogeneo",
        "sistema-de-edo-nao-homogeneo",
        "pontos-criticos-e-retrato-de-fase",
        "equacao-de-diferenca",
      ].map(edo),
    },
  ];
}

/** Cálculo a uma Variável A. */
export function calculoUmaVariavelAModules(find: FindLesson): Module[] {
  const { c1 } = pick(find);
  return [
    {
      title: "Matemática Básica",
      symbol: "√x",
      lessons: [{ ...c1("funcoes"), title: "Introdução às Funções" }],
    },
    {
      ...DER,
      lessons: [
        "introducao-as-derivadas",
        "derivadas-de-funcoes",
        "tecnicas-de-derivacao",
        "derivadas-laterais-e-diferenciabilidade",
        "primitivas",
      ].map(c1),
    },
    {
      ...APD,
      lessons: [
        "regra-de-lhopital",
        "reta-tangente",
        "taxa-de-variacao-e-taxas-relacionadas",
        "crescimento-e-decrescimento",
        "esboco-de-grafico",
        "otimizacao",
        "teorema-do-valor-medio",
        "serie-de-taylor-e-de-maclaurin",
      ].map(c1),
    },
  ];
}
