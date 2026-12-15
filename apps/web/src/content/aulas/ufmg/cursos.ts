import type { Module } from "../index";
import type { Lesson } from "../types";

/**
 * Cálculo 1, 2 e 3, Equações Diferenciais, Equações Diferenciais B e Cálculo
 * de Várias Variáveis da UFMG, na divisão de aulas da UFMG, montados só com
 * aulas que já existem (UERJ, UFRRJ e UFRJ).
 */
type FindLesson = (courseSlug: string, lessonSlug: string) => Lesson;

const f = (find: FindLesson, course: string) => (slug: string) => find(course, slug);

const SERIES = [
  "calculo-do-limite-de-uma-sequencia",
  "introducao-as-series",
  "criterios-para-convergencia-de-series-parte-1",
  "criterios-para-convergencia-de-series-parte-2",
];

const VARIAS_VARIAVEIS_INICIO = [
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

const VARIAS_VARIAVEIS_FIM = [
  "derivadas-direcionais",
  "pontos-criticos-de-funcoes-de-varias-variaveis",
  "maximo-e-minimo-globais-de-funcoes-de-varias-variaveis",
  "multiplicadores-de-lagrange",
];

const CURVAS = ["introducao-as-curvas", "parametrizacao-de-curvas", "derivada-de-vetores-e-aplicacoes", "integral-de-vetores-e-aplicacoes"];

export function calculo1UfmgModules(find: FindLesson): Module[] {
  const c1 = f(find, "uerj-calculo-1");
  const c2 = f(find, "uerj-calculo-2");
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
      lessons: [
        "introducao-a-integral",
        "teorema-fundamental-do-calculo",
        "metodos-de-integracao-parte-1",
        "tecnicas-de-integracao",
        "integrais-improprias",
        "soma-de-riemann",
      ].map(c1),
    },
    { title: "Aplicação de Integrais", symbol: "∫dV", lessons: ["calculo-de-areas", "calculo-de-volumes", "comprimento-de-arco"].map(c2) },
  ];
}

export function calculo2UfmgModules(find: FindLesson): Module[] {
  const c2 = f(find, "uerj-calculo-2");
  const c3 = f(find, "uerj-calculo-3");
  const c4 = f(find, "ufrj-calculo-4");
  return [
    { title: "Sequências e Séries", symbol: "aₙ", lessons: SERIES.map(c4) },
    { title: "Série de Potência", symbol: "Σ", lessons: ["series-de-potencia", "serie-de-taylor-e-de-maclaurin"].map(c4) },
    {
      title: "Curvas e Superfícies",
      symbol: "r(t)",
      lessons: ["conicas", "superficies-planos-cilindros-e-quadricas", ...CURVAS, "retas-e-planos-relativos-as-curvas"].map(c3),
    },
    {
      title: "Funções de Várias Variáveis",
      symbol: "(x,y)",
      lessons: [...VARIAS_VARIAVEIS_INICIO, ...VARIAS_VARIAVEIS_FIM].map(c2),
    },
  ];
}

export function calculo3UfmgModules(find: FindLesson): Module[] {
  const c2 = f(find, "uerj-calculo-2");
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
    { title: "Curvas e Superfícies", symbol: "r(t)", lessons: CURVAS.map(c3) },
    {
      title: "Integrais de Linha",
      symbol: "∮",
      lessons: [
        "parametrizacao-de-curvas-para-integrais-de-linha",
        "integral-de-linha-caso-escalar",
        "integral-de-linha-caso-vetorial",
        "teorema-de-green",
        "aplicacao-da-integral-de-linha",
      ].map(c3),
    },
    { title: "Funções de Várias Variáveis", symbol: "(x,y)", lessons: [c2("funcoes-de-tres-variaveis")] },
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

export function equacoesDiferenciaisUfmgModules(find: FindLesson): Module[] {
  const edo = f(find, "uerj-equacoes-diferenciais");
  const c4 = f(find, "ufrj-calculo-4");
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
    { title: "Série de Potência", symbol: "Σ", lessons: [c4("solucoes-de-edos-por-series")] },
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
  ];
}

export function equacoesDiferenciaisBUfmgModules(find: FindLesson): Module[] {
  const c4 = f(find, "ufrj-calculo-4");
  return [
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

export function calculoVariasVariaveisUfmgModules(find: FindLesson): Module[] {
  const c2 = f(find, "uerj-calculo-2");
  const c4 = f(find, "ufrj-calculo-4");
  return [
    { title: "Sequências e Séries", symbol: "aₙ", lessons: SERIES.map(c4) },
    {
      title: "Funções de Várias Variáveis",
      symbol: "(x,y)",
      lessons: [
        ...VARIAS_VARIAVEIS_INICIO,
        "reta-tangente-varias-variaveis",
        "reta-normal",
        ...VARIAS_VARIAVEIS_FIM,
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
      ].map(c2),
    },
    {
      title: "Integrais Triplas",
      symbol: "∭",
      lessons: ["introducao-as-integrais-triplas", "metodos-de-resolucao-de-integrais-triplas"].map(c2),
    },
  ];
}

// ---------------------------------------------------------------- Física

const OEM = [
  "introducao-a-ondas-eletromagneticas",
  "energia-da-luz-e-vetor-de-poynting",
  "momento-linear-pressao-e-forca-da-luz",
  "polarizacao-da-luz",
];

const MHS = ["introducao-ao-mhs", "oscilador-massa-mola", "energia-no-mhs", "pendulos", "mha-e-oscilacoes-forcadas"];

const ONDAS = [
  "introducao-a-ondas",
  "ondas-e-pulsos-na-corda",
  "interferencia-de-ondas-transversais",
  "ondas-sonoras",
  "tubos-sonoros-e-batimentos",
  "efeito-doppler",
];

const OPTICA_FISICA = ["interferencia", "interferencia-em-filmes-finos", "difracao", "difracao-por-multiplas-fendas", "redes-de-difracao"];

export function eletromagnetismoUfmgModules(find: FindLesson): Module[] {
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
        "inducao",
        "circuitos-com-indutores",
        "circuitos-ca",
      ].map(f3),
    },
    { title: "Ondas Eletromagnéticas e Luz", symbol: "c", lessons: OEM.map(f4) },
  ];
}

export function termodinamicaUfmgModules(find: FindLesson): Module[] {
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

export function opticaUfmgModules(find: FindLesson): Module[] {
  const f2 = f(find, "ufrj-fisica-2");
  const f4 = f(find, "ufrj-fisica-4");
  return [
    { title: "MHS e MHA", symbol: "k", lessons: MHS.map(f2) },
    { title: "Ondas", symbol: "λ", lessons: ONDAS.map(f2) },
    { title: "Ondas Eletromagnéticas e Luz", symbol: "c", lessons: OEM.map(f4) },
    { title: "Óptica Física", symbol: "a", lessons: OPTICA_FISICA.map(f4) },
  ];
}

export function quanticaUfmgModules(find: FindLesson): Module[] {
  const f4 = f(find, "ufrj-fisica-4");
  return [
    {
      title: "Quântica",
      symbol: "ψ",
      lessons: [
        "propriedades-dos-fotons",
        "radiacao-do-corpo-negro-e-espalhamento-compton",
        "espectros-atomicos-e-atomo-de-bohr",
        "dualidade-onda-particula-e-a-funcao-de-onda",
        "equacao-de-schrodinger-independente-do-tempo",
      ].map(f4),
    },
  ];
}

export function mecanicaUfmgModules(find: FindLesson): Module[] {
  const f1 = f(find, "ufrj-fisica-1");
  const g = f(find, "ufrrj-fisica-2");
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
      title: "Gravitação",
      symbol: "G",
      lessons: ["forca-e-campo-gravitacional", "orbitas-circulares", "energia-em-orbitas-circulares"].map(g),
    },
  ];
}

export function oscilacoesEOndasUfmgModules(find: FindLesson, optica: { espelhos: Lesson; refracao: Lesson }): Module[] {
  const f2 = f(find, "ufrj-fisica-2");
  const f4 = f(find, "ufrj-fisica-4");
  return [
    { title: "MHS e MHA", symbol: "k", lessons: MHS.map(f2) },
    { title: "Ondas", symbol: "λ", lessons: ONDAS.map(f2) },
    {
      title: "Ondas Eletromagnéticas e Luz",
      symbol: "c",
      lessons: ["introducao-a-ondas-eletromagneticas", "polarizacao-da-luz"].map(f4),
    },
    { title: "Óptica Geométrica", symbol: "n", lessons: [optica.espelhos, optica.refracao] },
    { title: "Óptica Física", symbol: "a", lessons: OPTICA_FISICA.map(f4) },
  ];
}
