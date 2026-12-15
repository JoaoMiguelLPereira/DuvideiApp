import type { Module } from "../index";
import type { Lesson } from "../types";

/**
 * Matemática Aplicada, Cálculo Fundamental e Cálculo Vetorial Aplicado da UFC,
 * na divisão de aulas da UFC, montados só com aulas que já existem (UERJ, UFRJ
 * e USP).
 */
type FindLesson = (courseSlug: string, lessonSlug: string) => Lesson;

const f = (find: FindLesson, course: string) => (slug: string) => find(course, slug);

function fourier(find: FindLesson): Module {
  const c4 = f(find, "ufrj-calculo-4");
  return {
    title: "Série de Fourier e EDP",
    symbol: "uₓₓ",
    lessons: [
      c4("serie-de-fourier"),
      c4("problema-de-valor-de-contorno"),
      c4("edp-equacoes-do-calor"),
      { ...c4("edp-equacao-da-onda"), title: "EDP - Equações da Onda" },
      c4("edp-equacao-de-laplace"),
    ],
  };
}

export function matematicaAplicadaUfcModules(find: FindLesson): Module[] {
  const edo = f(find, "uerj-equacoes-diferenciais");
  const c4 = f(find, "ufrj-calculo-4");
  return [
    { title: "EDO de 1ª Ordem", symbol: "y'", lessons: ["introducao-as-edos-de-1a-ordem", "edos-de-1a-ordem-classicas"].map(edo) },
    { title: "EDO de 2ª Ordem", symbol: "y''", lessons: ["edo-de-2a-ordem-homogenea", "edo-de-2a-ordem-nao-homogenea"].map(edo) },
    {
      title: "Sistema de EDO",
      symbol: "x'",
      lessons: ["introducao-aos-sistemas-de-edos", "sistema-de-edo-homogeneo", "sistema-de-edo-nao-homogeneo"].map(edo),
    },
    {
      title: "Transformada de Laplace",
      symbol: "ℒ",
      lessons: [
        "calculo-de-transformadas-de-funcoes-1",
        "calculo-de-transformadas-de-funcoes-2",
        "transformadas-inversas",
        "transformadas-topicos-adicionais",
        "edo-com-transformada-de-laplace",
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
    fourier(find),
  ];
}

export function calculoFundamentalUfcModules(find: FindLesson): Module[] {
  const c1 = f(find, "uerj-calculo-1");
  return [
    {
      title: "Limites",
      symbol: "∞",
      lessons: ["introducao-aos-limites", "como-sair-de-indeterminacoes", "limites-fundamentais", "continuidade", "assintotas"].map(c1),
    },
    {
      title: "Derivadas",
      symbol: "x'",
      lessons: ["introducao-as-derivadas", "derivadas-de-funcoes", "tecnicas-de-derivacao", "derivadas-laterais-e-diferenciabilidade"].map(c1),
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
      lessons: ["calculo-de-areas", "calculo-de-volumes", "comprimento-de-arco"].map(f(find, "uerj-calculo-2")),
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
        "integral-de-vetores-e-aplicacoes",
        "retas-e-planos-relativos-as-curvas",
      ].map(f(find, "uerj-calculo-3")),
    },
  ];
}

export function calculoVetorialUfcModules(find: FindLesson, taylorTresVariaveis: Lesson): Module[] {
  const c3 = f(find, "uerj-calculo-3");
  return [
    {
      title: "Funções Vetoriais",
      symbol: "F",
      lessons: ["introducao-as-funcoes-vetoriais", "derivadas-de-funcoes-vetoriais", "teorema-da-funcao-inversa", "teorema-da-funcao-implicita"].map(c3),
    },
    {
      title: "Polinômio de Taylor",
      symbol: "Pₙ",
      lessons: [
        { ...find("uerj-calculo-1", "serie-de-taylor-e-de-maclaurin"), title: "Polinômio de Taylor de Uma Variável" },
        { ...find("uerj-calculo-2", "aproximacao-de-funcoes-de-varias-variaveis"), title: "Polinômio de Taylor de Duas Variáveis" },
        taylorTresVariaveis,
      ],
    },
    fourier(find),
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
      lessons: [
        "parametrizacao-de-curvas-para-integrais-de-linha",
        "integral-de-linha-caso-escalar",
        "integral-de-linha-caso-vetorial",
        "teorema-de-green",
        "campo-conservativo",
        "aplicacao-da-integral-de-linha",
      ].map(c3),
    },
    {
      title: "Integrais de Superfície",
      symbol: "∯",
      lessons: ["parametrizacao-de-superficies", "integral-de-superficie-metodo-direto", "teorema-de-stokes", "teorema-de-gauss"].map(c3),
    },
  ];
}
