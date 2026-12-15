import type { Module } from "../index";
import type { Lesson } from "../types";

/**
 * Cálculo 1 a 4 e Equações Diferenciais Ordinárias da UFS, na divisão de aulas
 * da UFS, montados só com aulas que já existem (UERJ, UFRJ, PUC-Rio, USP e
 * CEFET/MG).
 */
type FindLesson = (courseSlug: string, lessonSlug: string) => Lesson;

const f = (find: FindLesson, course: string) => (slug: string) => find(course, slug);

export type UfsExtras = { aproximacaoDeFuncoes: Lesson; fourierTopicosAvancados: Lesson };

const EDO1 = [
  "introducao-as-edos-de-1a-ordem",
  "edos-de-1a-ordem-classicas",
  "modelagens-de-edo-de-1a-ordem",
  "outras-edos-de-1a-ordem",
  "aplicacao-de-edos-de-1a-ordem",
];
const LAPLACE = [
  "calculo-de-transformadas-de-funcoes-1",
  "calculo-de-transformadas-de-funcoes-2",
  "transformadas-inversas",
  "transformadas-topicos-adicionais",
  "edo-com-transformada-de-laplace",
];

export function calculo1UfsModules(find: FindLesson, extras: UfsExtras): Module[] {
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
      title: "Integrais",
      symbol: "∫",
      lessons: [
        "introducao-a-integral",
        "teorema-fundamental-do-calculo",
        "metodos-de-integracao-parte-1",
        "tecnicas-de-integracao",
        "integrais-improprias",
        "soma-de-riemann",
      ].map(c1),
    },
    {
      title: "Aplicação de Integrais",
      symbol: "∫dV",
      lessons: [
        ...["calculo-de-areas", "calculo-de-volumes", "comprimento-de-arco"].map(f(find, "uerj-calculo-2")),
        find("puc-rio-calculo-b-mat1158", "aplicacoes-da-integral"),
      ],
    },
  ];
}

export function calculo2UfsModules(find: FindLesson): Module[] {
  const c4 = f(find, "ufrj-calculo-4");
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
    { title: "Série de Potência", symbol: "Σ", lessons: ["series-de-potencia", "serie-de-taylor-e-de-maclaurin"].map(c4) },
    {
      title: "Curvas e Superfícies",
      symbol: "r(t)",
      lessons: [
        "introducao-as-curvas",
        "parametrizacao-de-curvas",
        "derivada-de-vetores-e-aplicacoes",
        "integral-de-vetores-e-aplicacoes",
        "retas-e-planos-relativos-as-curvas",
      ].map(f(find, "uerj-calculo-3")),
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
        "derivadas-direcionais",
        "pontos-criticos-de-funcoes-de-varias-variaveis",
        "maximo-e-minimo-globais-de-funcoes-de-varias-variaveis",
        "multiplicadores-de-lagrange",
        "aproximacao-de-funcoes-de-varias-variaveis",
      ].map(f(find, "uerj-calculo-2")),
    },
  ];
}

export function calculo3UfsModules(find: FindLesson): Module[] {
  const c3 = f(find, "uerj-calculo-3");
  return [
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
        "teorema-de-gauss",
        "aplicacao-de-integrais-de-superficie",
      ].map(c3),
    },
  ];
}

export function calculo4UfsModules(find: FindLesson, extras: UfsExtras): Module[] {
  const edo = f(find, "uerj-equacoes-diferenciais");
  const c4 = f(find, "ufrj-calculo-4");
  return [
    { title: "EDO de 1ª Ordem", symbol: "y'", lessons: EDO1.map(edo) },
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
    { title: "Transformada de Laplace", symbol: "ℒ", lessons: LAPLACE.map(edo) },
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
        c4("edp-equacoes-quaisquer"),
      ],
    },
  ];
}

export function edoUfsModules(find: FindLesson): Module[] {
  const edo = f(find, "uerj-equacoes-diferenciais");
  return [
    { title: "EDO de 1ª Ordem", symbol: "y'", lessons: EDO1.map(edo) },
    { title: "Transformada de Laplace", symbol: "ℒ", lessons: LAPLACE.map(edo) },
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

// ---------------------------------------------------------------- Física

export type UfsFisicaExtras = { equilibrio2D3D: Lesson; espelhos: Lesson; refracao: Lesson };

export function fisicaAUfsModules(find: FindLesson, extras: UfsFisicaExtras): Module[] {
  const f1 = f(find, "ufrj-fisica-1");
  const est = f(find, "puc-rio-fisica-b-fis1026");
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
    { title: "Cinemática Angular", symbol: "ω", lessons: [f1("movimento-circular-uniforme")] },
    {
      title: "Leis de Newton",
      symbol: "F",
      lessons: ["leis-de-newton", "forcas-peso-normal-e-tracao", "atrito", "forcas-elastica-centripeta-e-de-arraste"].map(f1),
    },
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
    {
      title: "Estática",
      symbol: "τ",
      lessons: [est("introducao-ao-equilibrio-estatico"), est("equilibrio-estatico-em-cordas-e-barras"), extras.equilibrio2D3D, est("elasticidade")],
    },
    { title: "MHS e MHA", symbol: "k", lessons: ["introducao-ao-mhs", "oscilador-massa-mola"].map((slug) => find("ufrj-fisica-2", slug)) },
  ];
}

export function fisicaBUfsModules(find: FindLesson): Module[] {
  const f3 = f(find, "ufrrj-fisica-3");
  return [
    {
      title: "Relatividade",
      symbol: "γ",
      lessons: ["relatividade-do-tempo-e-das-distancias", "transformacao-de-lorentz"].map((slug) => find("ufrj-fisica-4", slug)),
    },
    {
      title: "Gravitação",
      symbol: "G",
      lessons: ["forca-e-campo-gravitacional", "orbitas-circulares", "energia-em-orbitas-circulares"].map((slug) => find("ufrrj-fisica-2", slug)),
    },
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
    { title: "Circuitos Elétricos", symbol: "i", lessons: ["corrente-eletrica", "resistencia-e-lei-de-ohm"].map(f3) },
    {
      title: "Magnetismo",
      symbol: "B",
      lessons: [
        "campo-e-forca-magnetica",
        "lei-de-biot-savart",
        "lei-de-ampere",
        "lei-de-faraday-e-lei-de-lenz",
        "inducao",
        "circuitos-com-indutores",
        "circuitos-ca",
      ].map(f3),
    },
    { title: "Ondas Eletromagnéticas e Luz", symbol: "c", lessons: [f3("introducao-a-ondas-eletromagneticas")] },
  ];
}

export function fisicaCUfsModules(find: FindLesson, extras: UfsFisicaExtras): Module[] {
  const f2 = f(find, "ufrj-fisica-2");
  const f4 = f(find, "ufrj-fisica-4");
  return [
    {
      title: "MHS e MHA",
      symbol: "k",
      lessons: ["introducao-ao-mhs", "oscilador-massa-mola", "energia-no-mhs", "pendulos", "mha-e-oscilacoes-forcadas"].map(f2),
    },
    {
      title: "Ondas",
      symbol: "λ",
      lessons: [
        "introducao-a-ondas",
        "ondas-e-pulsos-na-corda",
        "interferencia-de-ondas-transversais",
        "ondas-sonoras",
        "tubos-sonoros-e-batimentos",
        "efeito-doppler",
      ].map(f2),
    },
    {
      title: "Ondas Eletromagnéticas e Luz",
      symbol: "c",
      lessons: [
        "introducao-a-ondas-eletromagneticas",
        "energia-da-luz-e-vetor-de-poynting",
        "momento-linear-pressao-e-forca-da-luz",
        "polarizacao-da-luz",
      ].map(f4),
    },
    { title: "Óptica Geométrica", symbol: "n", lessons: [extras.espelhos, extras.refracao] },
    { title: "Óptica Física", symbol: "a", lessons: ["interferencia", "difracao", "difracao-por-multiplas-fendas", "redes-de-difracao"].map(f4) },
    { title: "Fenômenos da Luz", symbol: "θ", lessons: [f4("refracao-e-reflexao")] },
    { title: "Relatividade", symbol: "γ", lessons: [f4("efeito-doppler-relativistico")] },
    {
      title: "Quântica",
      symbol: "ψ",
      lessons: ["propriedades-dos-fotons", "radiacao-do-corpo-negro-e-espalhamento-compton", "dualidade-onda-particula-e-a-funcao-de-onda"].map(f4),
    },
  ];
}
