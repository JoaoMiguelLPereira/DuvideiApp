import type { Module } from "../index";
import type { Lesson } from "../types";

/**
 * Cálculo Diferencial e Integral I a IV da UNESP, na divisão de aulas da
 * UNESP, montados só com aulas que já existem (UERJ, PUC-Rio, USP e CEFET/MG).
 */
type FindLesson = (courseSlug: string, lessonSlug: string) => Lesson;

const f = (find: FindLesson, course: string) => (slug: string) => find(course, slug);

export type UnespExtras = { aproximacaoDeFuncoes: Lesson; taylorTresVariaveis: Lesson };

const APLICACAO_DERIVADAS = [
  "regra-de-lhopital",
  "reta-tangente",
  "taxa-de-variacao-e-taxas-relacionadas",
  "crescimento-e-decrescimento",
  "esboco-de-grafico",
  "otimizacao",
  "teorema-do-valor-medio",
];
const DERIVADAS = ["introducao-as-derivadas", "derivadas-de-funcoes", "tecnicas-de-derivacao", "derivadas-laterais-e-diferenciabilidade"];

export function cdi1UnespModules(find: FindLesson): Module[] {
  const c1 = f(find, "uerj-calculo-1");
  return [
    { title: "Pré-Cálculo", symbol: "f(x)", lessons: [c1("funcoes")] },
    {
      title: "Limites",
      symbol: "∞",
      lessons: ["introducao-aos-limites", "como-sair-de-indeterminacoes", "limites-fundamentais", "continuidade", "assintotas"].map(c1),
    },
    { title: "Derivadas", symbol: "x'", lessons: DERIVADAS.map(c1) },
    { title: "Aplicação de Derivadas", symbol: "dx", lessons: APLICACAO_DERIVADAS.map(c1) },
  ];
}

export function cdi2UnespModules(find: FindLesson, extras: UnespExtras): Module[] {
  const c1 = f(find, "uerj-calculo-1");
  const c2 = f(find, "uerj-calculo-2");
  return [
    { title: "Aplicação de Derivadas", symbol: "dx", lessons: [...APLICACAO_DERIVADAS.map(c1), extras.aproximacaoDeFuncoes] },
    { title: "Derivadas", symbol: "x'", lessons: [...DERIVADAS, "primitivas"].map(c1) },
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
      title: "Aplicação de Integrais",
      symbol: "∫dV",
      lessons: [
        ...["calculo-de-areas", "calculo-de-volumes", "comprimento-de-arco"].map(c2),
        find("puc-rio-calculo-b-mat1158", "aplicacoes-da-integral"),
      ],
    },
    { title: "Curvas e Superfícies", symbol: "r(t)", lessons: [find("uerj-calculo-3", "parametrizacao-de-curvas")] },
  ];
}

export function cdi3UnespModules(find: FindLesson, extras: UnespExtras): Module[] {
  const c2 = f(find, "uerj-calculo-2");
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
      ].map(c2),
    },
    // no print da UNESP o módulo "Funções Vetoriais" aparece aqui sem aulas
    {
      title: "Polinômio de Taylor",
      symbol: "Pₙ",
      lessons: [
        { ...c2("aproximacao-de-funcoes-de-varias-variaveis"), title: "Polinômio de Taylor de Duas Variáveis" },
        extras.taylorTresVariaveis,
      ],
    },
  ];
}

export function cdi4UnespModules(find: FindLesson): Module[] {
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
      title: "Funções Vetoriais",
      symbol: "F",
      lessons: ["introducao-as-funcoes-vetoriais", "derivadas-de-funcoes-vetoriais", "teorema-da-funcao-inversa", "teorema-da-funcao-implicita"].map(c3),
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
      lessons: ["parametrizacao-de-superficies", "integral-de-superficie-metodo-direto", "teorema-de-stokes", "teorema-de-gauss"].map(c3),
    },
  ];
}

// ---------------------------------------------------------------- Física

const CIRCULAR = ["movimento-circular-uniforme", "movimento-circular-acelerado"];

export function fisica1UnespModules(find: FindLesson): Module[] {
  const f1 = f(find, "ufrj-fisica-1");
  return [
    {
      title: "Grandezas Físicas",
      symbol: "m",
      lessons: ["dimensoes-e-unidades", "algarismos-significativos", "vetores"].map((slug) => find("uerj-fisica-1", slug)),
    },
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
    { title: "Cinemática Angular", symbol: "ω", lessons: CIRCULAR.map(f1) },
    {
      title: "Leis de Newton",
      symbol: "F",
      lessons: ["leis-de-newton", "forcas-peso-normal-e-tracao", "atrito", "forcas-elastica-centripeta-e-de-arraste"].map(f1),
    },
    {
      title: "Energia",
      symbol: "K",
      lessons: ["energia-cinetica-e-potencial", "conservacao-de-energia", "trabalho", "forcas-conservativas-e-nao-conservativas"].map(f1),
    },
    {
      title: "Sistemas de Partículas",
      symbol: "p",
      lessons: ["momento-linear-e-impulso", "conservacao-do-momento-linear", "colisoes", "centro-de-massa"].map(f1),
    },
  ];
}

export function fisica2UnespModules(find: FindLesson): Module[] {
  const f1 = f(find, "ufrj-fisica-1");
  const f2 = f(find, "ufrj-fisica-2");
  return [
    { title: "Cinemática Angular", symbol: "ω", lessons: CIRCULAR.map(f1) },
    { title: "Dinâmica de Rotação", symbol: "I", lessons: ["momento-de-inercia", "torque", "momento-angular"].map(f1) },
    {
      title: "MHS e MHA",
      symbol: "k",
      lessons: ["introducao-ao-mhs", "oscilador-massa-mola", "energia-no-mhs", "pendulos", "mha-e-oscilacoes-forcadas"].map(f2),
    },
    { title: "Fluidos", symbol: "ρ", lessons: ["introducao-aos-fluidos", "pressao-hidrostatica-e-empuxo", "hidrodinamica"].map(f2) },
    {
      title: "Termodinâmica",
      symbol: "T",
      lessons: [
        "escalas-de-temperatura-e-dilatacao-termica",
        "transferencia-de-calor",
        "gases-ideais",
        "primeira-lei-da-termodinamica",
        "maquinas-termicas",
        "segunda-lei-da-termodinamica",
      ].map(f2),
    },
  ];
}

export function fisica3UnespModules(find: FindLesson, optica: { espelhos: Lesson; refracao: Lesson }): Module[] {
  const f3 = f(find, "ufrrj-fisica-3");
  const f4 = f(find, "ufrj-fisica-4");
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
    {
      title: "Circuitos Elétricos",
      symbol: "i",
      lessons: ["corrente-eletrica", "resistencia-e-lei-de-ohm", "potencia-e-forca-eletromotriz", "circuitos-i"].map(f3),
    },
    {
      title: "Magnetismo",
      symbol: "B",
      lessons: ["campo-e-forca-magnetica", "lei-de-biot-savart", "lei-de-ampere", "lei-de-faraday-e-lei-de-lenz"].map(f3),
    },
    { title: "Ondas Eletromagnéticas e Luz", symbol: "c", lessons: [f4("introducao-a-ondas-eletromagneticas")] },
    { title: "Fenômenos da Luz", symbol: "θ", lessons: [f4("refracao-e-reflexao")] },
    { title: "Óptica Geométrica", symbol: "n", lessons: [optica.espelhos, optica.refracao] },
    {
      title: "Óptica Física",
      symbol: "a",
      lessons: ["interferencia", "interferencia-em-filmes-finos", "difracao", "difracao-por-multiplas-fendas", "redes-de-difracao"].map(f4),
    },
  ];
}
