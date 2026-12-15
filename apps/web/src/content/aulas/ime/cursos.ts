import type { Module } from "../index";
import type { Lesson } from "../types";

/**
 * Física 1 e 2 do IME, na divisão de aulas do IME, montadas só com aulas que
 * já existem (UFRJ e UFRRJ).
 */
type FindLesson = (courseSlug: string, lessonSlug: string) => Lesson;

const f = (find: FindLesson, course: string) => (slug: string) => find(course, slug);

export function fisica1ImeModules(find: FindLesson): Module[] {
  const f1 = f(find, "ufrj-fisica-1");
  const f2 = f(find, "ufrj-fisica-2");
  const f3 = f(find, "ufrrj-fisica-3");
  return [
    {
      title: "Cinemática Retilínea",
      symbol: "g",
      lessons: [
        "velocidade-e-aceleracao",
        "movimento-retilineo-uniformemente-variado",
        "movimento-em-duas-ou-tres-dimensoes",
        "lancamento-horizontal-e-obliquo",
        "movimento-relativo",
      ].map(f1),
    },
    { title: "Cinemática Angular", symbol: "ω", lessons: ["movimento-circular-uniforme", "movimento-circular-acelerado"].map(f1) },
    { title: "Leis de Newton", symbol: "F", lessons: ["leis-de-newton", "forcas-peso-normal-e-tracao", "atrito"].map(f1) },
    {
      title: "Energia",
      symbol: "K",
      lessons: [
        "energia-cinetica-e-potencial",
        "conservacao-de-energia",
        "trabalho",
        "forcas-conservativas-e-nao-conservativas",
        "relacionando-energia-potencial-e-forca",
      ].map(f1),
    },
    {
      title: "Sistemas de Partículas",
      symbol: "p",
      lessons: ["momento-linear-e-impulso", "conservacao-do-momento-linear", "colisoes", "centro-de-massa"].map(f1),
    },
    { title: "Dinâmica de Rotação", symbol: "I", lessons: ["momento-de-inercia", "torque", "momento-angular"].map(f1) },
    { title: "Eletricidade", symbol: "E", lessons: ["cargas-eletricas", "potencial-eletrico"].map(f3) },
    { title: "Magnetismo", symbol: "B", lessons: ["campo-e-forca-magnetica", "lei-de-biot-savart"].map(f3) },
    { title: "MHS e MHA", symbol: "k", lessons: ["introducao-ao-mhs", "energia-no-mhs"].map(f2) },
    { title: "Fluidos", symbol: "ρ", lessons: ["introducao-aos-fluidos", "pressao-hidrostatica-e-empuxo", "hidrodinamica"].map(f2) },
  ];
}

export function fisica2ImeModules(find: FindLesson): Module[] {
  const f3 = f(find, "ufrrj-fisica-3");
  return [
    {
      title: "Eletricidade",
      symbol: "E",
      lessons: [
        "cargas-eletricas",
        "campo-eletrico-e-cargas-pontuais",
        "campo-eletrico-e-corpos-extensos",
        "lei-de-gauss",
        "potencial-eletrico",
        "capacitores",
      ].map(f3),
    },
    { title: "Circuitos Elétricos", symbol: "i", lessons: ["corrente-eletrica", "resistencia-e-lei-de-ohm", "potencia-e-forca-eletromotriz"].map(f3) },
    {
      title: "Magnetismo",
      symbol: "B",
      lessons: ["campo-e-forca-magnetica", "lei-de-biot-savart", "lei-de-ampere", "lei-de-faraday-e-lei-de-lenz", "inducao"].map(f3),
    },
    {
      title: "Termodinâmica",
      symbol: "T",
      lessons: ["gases-ideais", "primeira-lei-da-termodinamica", "segunda-lei-da-termodinamica"].map((slug) => find("ufrj-fisica-2", slug)),
    },
  ];
}

// ---------------------------------------------------------------- Cálculo

export function calculo1ImeModules(find: FindLesson): Module[] {
  const c1 = f(find, "uerj-calculo-1");
  const c2 = f(find, "uerj-calculo-2");
  return [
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
      lessons: [
        "introducao-a-integral",
        "teorema-fundamental-do-calculo",
        "metodos-de-integracao-parte-1",
        "tecnicas-de-integracao",
        "integrais-improprias",
        "soma-de-riemann",
        "integrais-e-problema-do-valor-inicial",
      ].map(c1),
    },
    {
      title: "Sequências e Séries",
      symbol: "aₙ",
      lessons: [
        "calculo-do-limite-de-uma-sequencia",
        "criterios-para-convergencia-de-series-parte-1",
        "criterios-para-convergencia-de-series-parte-2",
      ].map(f(find, "ufrj-calculo-4")),
    },
    {
      title: "Polinômio de Taylor",
      symbol: "Pₙ",
      lessons: [{ ...c1("serie-de-taylor-e-de-maclaurin"), title: "Polinômio de Taylor de Uma Variável" }],
    },
    { title: "Curvas e Superfícies", symbol: "r(t)", lessons: [find("uerj-calculo-3", "parametrizacao-de-curvas")] },
    { title: "Aplicação de Integrais", symbol: "∫dV", lessons: ["calculo-de-areas", "calculo-de-volumes"].map(c2) },
  ];
}

export function calculo2ImeModules(find: FindLesson): Module[] {
  const c3 = f(find, "uerj-calculo-3");
  return [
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
      ].map(f(find, "uerj-calculo-2")),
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
      title: "Funções Vetoriais",
      symbol: "F",
      lessons: ["introducao-as-funcoes-vetoriais", "derivadas-de-funcoes-vetoriais", "teorema-da-funcao-implicita"].map(c3),
    },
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
      lessons: [
        "parametrizacao-de-superficies",
        "integral-de-superficie-metodo-direto",
        "teorema-de-stokes",
        "aplicacao-de-integrais-de-superficie",
      ].map(c3),
    },
  ];
}

export function calculo3ImeModules(find: FindLesson, fourierTopicosAvancados: Lesson): Module[] {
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
    {
      title: "Transformada de Laplace",
      symbol: "ℒ",
      lessons: ["calculo-de-transformadas-de-funcoes-1", "edo-com-transformada-de-laplace"].map(edo),
    },
    {
      title: "Série de Fourier e EDP",
      symbol: "uₓₓ",
      lessons: [
        c4("serie-de-fourier"),
        fourierTopicosAvancados,
        c4("problema-de-valor-de-contorno"),
        c4("edp-equacoes-do-calor"),
        { ...c4("edp-equacao-da-onda"), title: "EDP - Equações da Onda" },
        c4("edp-equacao-de-laplace"),
        c4("edp-equacoes-quaisquer"),
      ],
    },
  ];
}
