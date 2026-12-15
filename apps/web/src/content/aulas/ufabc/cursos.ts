import type { Module } from "../index";
import type { Lesson } from "../types";

/**
 * Bases Matemáticas, Funções de uma Variável, Funções de Várias Variáveis e
 * Introdução às EDOs da UFABC, na divisão de aulas da UFABC, montadas só com
 * aulas que já existem (UERJ, UFRRJ, PUC-Rio e CEFET/MG).
 */
type FindLesson = (courseSlug: string, lessonSlug: string) => Lesson;

const f = (find: FindLesson, course: string) => (slug: string) => find(course, slug);

export function basesMatematicasUfabcModules(find: FindLesson): Module[] {
  const c1 = f(find, "uerj-calculo-1");
  return [
    {
      title: "Pré-Cálculo",
      symbol: "f(x)",
      lessons: [find("ufrrj-calculo-1", "logica"), ...["conjuntos", "polinomios", "equacoes", "funcoes", "inequacoes"].map(c1)],
    },
    {
      title: "Limites",
      symbol: "∞",
      lessons: ["introducao-aos-limites", "como-sair-de-indeterminacoes", "limites-fundamentais", "continuidade", "assintotas"].map(c1),
    },
  ];
}

export function funcoesDeUmaVariavelUfabcModules(find: FindLesson, aproximacaoDeFuncoes: Lesson): Module[] {
  const c1 = f(find, "uerj-calculo-1");
  const c2 = f(find, "uerj-calculo-2");
  return [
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
        ...["regra-de-lhopital", "reta-tangente", "taxa-de-variacao-e-taxas-relacionadas", "crescimento-e-decrescimento", "esboco-de-grafico", "otimizacao"].map(c1),
        aproximacaoDeFuncoes,
      ],
    },
    {
      title: "Polinômio de Taylor",
      symbol: "Pₙ",
      lessons: [{ ...c1("serie-de-taylor-e-de-maclaurin"), title: "Polinômio de Taylor de Uma Variável" }],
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
        ...["calculo-de-areas", "calculo-de-volumes", "comprimento-de-arco"].map(c2),
        find("puc-rio-calculo-b-mat1158", "aplicacoes-da-integral"),
      ],
    },
  ];
}

export function funcoesDeVariasVariaveisUfabcModules(find: FindLesson): Module[] {
  const c2 = f(find, "uerj-calculo-2");
  const c3 = f(find, "uerj-calculo-3");
  return [
    {
      title: "Curvas e Superfícies",
      symbol: "r(t)",
      lessons: ["superficies-planos-cilindros-e-quadricas", "introducao-as-curvas", "parametrizacao-de-curvas"].map(c3),
    },
    {
      title: "Funções de Várias Variáveis",
      symbol: "(x,y)",
      lessons: [
        "introducao-as-funcoes-de-varias-variaveis",
        "funcoes-de-duas-variaveis",
        "limite-de-funcoes-de-varias-variaveis",
        "limites-tecnicas-de-resolucao",
        "continuidade-de-funcoes-de-varias-variaveis",
        "derivadas-parciais-e-vetor-gradiente",
        "diferenciabilidade",
        "regra-da-cadeia",
        "plano-tangente",
        "reta-normal",
        "derivadas-direcionais",
        "pontos-criticos-de-funcoes-de-varias-variaveis",
        "maximo-e-minimo-globais-de-funcoes-de-varias-variaveis",
        "multiplicadores-de-lagrange",
        "aproximacao-de-funcoes-de-varias-variaveis",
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
    {
      title: "Integrais Triplas",
      symbol: "∭",
      lessons: ["introducao-as-integrais-triplas", "metodos-de-resolucao-de-integrais-triplas", "aplicacao-de-integrais-triplas"].map(c3),
    },
  ];
}

export function introducaoEdoUfabcModules(find: FindLesson): Module[] {
  const edo = f(find, "uerj-equacoes-diferenciais");
  return [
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
      lessons: ["introducao-aos-sistemas-de-edos", "sistema-de-edo-homogeneo", "sistema-de-edo-nao-homogeneo", "pontos-criticos-e-retrato-de-fase"].map(edo),
    },
  ];
}

// ---------------------------------------------------------------- Física

export function fenomenosMecanicosUfabcModules(find: FindLesson): Module[] {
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
    { title: "Cinemática Angular", symbol: "ω", lessons: ["movimento-circular-uniforme", "movimento-circular-acelerado"].map(f1) },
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
    { title: "Dinâmica de Rotação", symbol: "I", lessons: ["momento-de-inercia", "torque", "momento-angular"].map(f1) },
  ];
}

export function fenomenosTermicosUfabcModules(find: FindLesson): Module[] {
  const f2 = f(find, "ufrj-fisica-2");
  return [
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

export function fenomenosEletromagneticosUfabcModules(find: FindLesson): Module[] {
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
    {
      title: "Circuitos Elétricos",
      symbol: "i",
      lessons: ["corrente-eletrica", "resistencia-e-lei-de-ohm", "potencia-e-forca-eletromotriz", "circuitos-i", "circuitos-ii"].map(f3),
    },
    {
      title: "Magnetismo",
      symbol: "B",
      lessons: [
        "campo-e-forca-magnetica",
        "lei-de-biot-savart",
        "lei-de-ampere",
        "lei-de-faraday-e-lei-de-lenz",
        "circuitos-com-indutores",
        "circuitos-ca",
      ].map(f3),
    },
    { title: "Ondas Eletromagnéticas e Luz", symbol: "c", lessons: [f3("introducao-a-ondas-eletromagneticas")] },
  ];
}

export function fisicaQuanticaUfabcModules(find: FindLesson): Module[] {
  const f4 = f(find, "ufrj-fisica-4");
  return [
    {
      title: "Quântica",
      symbol: "ψ",
      lessons: [
        ...[
          "propriedades-dos-fotons",
          "radiacao-do-corpo-negro-e-espalhamento-compton",
          "espectros-atomicos-e-atomo-de-bohr",
          "dualidade-onda-particula-e-a-funcao-de-onda",
          "equacao-de-schrodinger-independente-do-tempo",
        ].map(f4),
        find("puc-rio-fisica-4-fis1061", "atomo-de-hidrogenio"),
      ],
    },
  ];
}
