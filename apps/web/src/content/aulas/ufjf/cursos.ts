import type { Module } from "../index";
import type { Lesson } from "../types";

/**
 * Cálculo 1, 2 e 3 e Equações Diferenciais I e II da UFJF, na divisão de aulas
 * da UFJF, montados só com aulas que já existem (UERJ, UFRRJ, UFRJ, PUC-Rio,
 * USP e CEFET/MG).
 */
type FindLesson = (courseSlug: string, lessonSlug: string) => Lesson;

const f = (find: FindLesson, course: string) => (slug: string) => find(course, slug);

export type UfjfExtras = { aproximacaoDeFuncoes: Lesson; fourierTopicosAvancados: Lesson };

const VV_BASE = [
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
];

export function calculo1UfjfModules(find: FindLesson, extras: UfjfExtras): Module[] {
  const c1 = f(find, "uerj-calculo-1");
  return [
    {
      title: "Pré-Cálculo",
      symbol: "f(x)",
      lessons: [
        find("ufrrj-calculo-1", "logica"),
        ...["conjuntos", "polinomios", "trigonometria", "equacoes", "funcoes", "inequacoes"].map(c1),
      ],
    },
    {
      title: "Limites",
      symbol: "∞",
      lessons: ["introducao-aos-limites", "como-sair-de-indeterminacoes", "limites-fundamentais", "continuidade", "assintotas"].map(c1),
    },
    {
      title: "Derivadas",
      symbol: "x'",
      lessons: [
        "introducao-as-derivadas",
        "derivadas-de-funcoes",
        "tecnicas-de-derivacao",
        "derivadas-laterais-e-diferenciabilidade",
        "primitivas",
      ].map(c1),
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
        extras.aproximacaoDeFuncoes,
      ],
    },
    {
      title: "Polinômio de Taylor",
      symbol: "Pₙ",
      lessons: [{ ...c1("serie-de-taylor-e-de-maclaurin"), title: "Polinômio de Taylor de Uma Variável" }],
    },
  ];
}

export function calculo2UfjfModules(find: FindLesson): Module[] {
  const c2 = f(find, "uerj-calculo-2");
  return [
    {
      title: "Integrais",
      symbol: "∫",
      lessons: [
        "introducao-a-integral",
        "teorema-fundamental-do-calculo",
        "metodos-de-integracao-parte-1",
        "tecnicas-de-integracao",
        "integrais-improprias",
        "soma-de-riemann",
      ].map(f(find, "uerj-calculo-1")),
    },
    {
      title: "Aplicação de Integrais",
      symbol: "∫dV",
      lessons: [
        ...["calculo-de-areas", "calculo-de-volumes", "comprimento-de-arco"].map(c2),
        find("puc-rio-calculo-b-mat1158", "aplicacoes-da-integral"),
      ],
    },
    { title: "Curvas e Superfícies", symbol: "r(t)", lessons: [find("uerj-calculo-3", "superficies-planos-cilindros-e-quadricas")] },
    {
      title: "Funções de Várias Variáveis",
      symbol: "(x,y)",
      lessons: [
        ...VV_BASE,
        "pontos-criticos-de-funcoes-de-varias-variaveis",
        "maximo-e-minimo-globais-de-funcoes-de-varias-variaveis",
        "multiplicadores-de-lagrange",
        "aproximacao-de-funcoes-de-varias-variaveis",
      ].map(c2),
    },
  ];
}

export function calculo3UfjfModules(find: FindLesson): Module[] {
  const c2 = f(find, "uerj-calculo-2");
  const c3 = f(find, "uerj-calculo-3");
  return [
    {
      title: "Funções Vetoriais",
      symbol: "F",
      lessons: ["introducao-as-funcoes-vetoriais", "derivadas-de-funcoes-vetoriais", "teorema-da-funcao-inversa", "teorema-da-funcao-implicita"].map(c3),
    },
    {
      title: "Funções de Várias Variáveis",
      symbol: "(x,y)",
      lessons: [...VV_BASE, "reta-tangente-varias-variaveis", "reta-normal", "derivadas-direcionais"].map(c2),
    },
    {
      title: "Curvas e Superfícies",
      symbol: "r(t)",
      lessons: ["conicas", "introducao-as-curvas", "parametrizacao-de-curvas", "integral-de-vetores-e-aplicacoes"].map(c3),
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
      lessons: ["parametrizacao-de-superficies", "integral-de-superficie-metodo-direto", "teorema-de-stokes", "teorema-de-gauss"].map(c3),
    },
  ];
}

export function ed1UfjfModules(find: FindLesson): Module[] {
  const c4 = f(find, "ufrj-calculo-4");
  const edo = f(find, "uerj-equacoes-diferenciais");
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
      title: "EDO de 1ª Ordem",
      symbol: "y'",
      lessons: ["introducao-as-edos-de-1a-ordem", "edos-de-1a-ordem-classicas", "modelagens-de-edo-de-1a-ordem"].map(edo),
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
      title: "Série de Potência",
      symbol: "Σ",
      lessons: ["series-de-potencia", "serie-de-taylor-e-de-maclaurin", "solucoes-de-edos-por-series"].map(c4),
    },
  ];
}

export function ed2UfjfModules(find: FindLesson, extras: UfjfExtras): Module[] {
  const c4 = f(find, "ufrj-calculo-4");
  return [
    {
      title: "Transformada de Laplace",
      symbol: "ℒ",
      lessons: [
        "calculo-de-transformadas-de-funcoes-1",
        "calculo-de-transformadas-de-funcoes-2",
        "transformadas-inversas",
        "transformadas-topicos-adicionais",
        "edo-com-transformada-de-laplace",
      ].map(f(find, "uerj-equacoes-diferenciais")),
    },
    {
      title: "Série de Fourier e EDP",
      symbol: "uₓₓ",
      lessons: [
        c4("serie-de-fourier"),
        extras.fourierTopicosAvancados,
        c4("problema-de-valor-de-contorno"),
        c4("edp-equacoes-do-calor"),
        { ...c4("edp-equacao-da-onda"), title: "EDP - Equações da Onda" },
        c4("edp-equacao-de-laplace"),
      ],
    },
  ];
}
