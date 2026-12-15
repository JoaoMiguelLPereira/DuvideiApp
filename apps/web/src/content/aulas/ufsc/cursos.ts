import type { Module } from "../index";
import type { Lesson } from "../types";

/**
 * Física 1 a 4 da UFSC, na divisão de aulas da UFSC, montadas só com aulas que
 * já existem (UERJ, UFRJ, UFRRJ, PUC-Rio e Unicamp).
 */
type FindLesson = (courseSlug: string, lessonSlug: string) => Lesson;

const f = (find: FindLesson, course: string) => (slug: string) => find(course, slug);

const CIRCULAR = ["movimento-circular-uniforme", "movimento-circular-acelerado"];

export function fisica1UfscModules(find: FindLesson): Module[] {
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
  ];
}

export function fisica2UfscModules(find: FindLesson, equilibrio2D3D: Lesson): Module[] {
  const f1 = f(find, "ufrj-fisica-1");
  const f2 = f(find, "ufrj-fisica-2");
  const est = f(find, "puc-rio-fisica-b-fis1026");
  return [
    { title: "Cinemática Angular", symbol: "ω", lessons: CIRCULAR.map(f1) },
    { title: "Dinâmica de Rotação", symbol: "I", lessons: ["momento-de-inercia", "torque", "momento-angular"].map(f1) },
    {
      title: "Estática",
      symbol: "τ",
      lessons: [est("introducao-ao-equilibrio-estatico"), est("equilibrio-estatico-em-cordas-e-barras"), equilibrio2D3D, est("elasticidade")],
    },
    { title: "MHS e MHA", symbol: "k", lessons: ["introducao-ao-mhs", "oscilador-massa-mola", "energia-no-mhs", "pendulos"].map(f2) },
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

export function fisica3UfscModules(find: FindLesson): Module[] {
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
      lessons: ["campo-e-forca-magnetica", "lei-de-biot-savart", "lei-de-ampere", "lei-de-faraday-e-lei-de-lenz"].map(f3),
    },
  ];
}

export function fisica4UfscModules(find: FindLesson): Module[] {
  const f4 = f(find, "ufrj-fisica-4");
  return [
    { title: "Magnetismo", symbol: "B", lessons: ["inducao", "circuitos-com-indutores", "circuitos-ca"].map(f(find, "ufrrj-fisica-3")) },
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
    {
      title: "Óptica Física",
      symbol: "a",
      lessons: ["interferencia", "interferencia-em-filmes-finos", "difracao", "difracao-por-multiplas-fendas", "redes-de-difracao"].map(f4),
    },
    {
      title: "Relatividade",
      symbol: "γ",
      lessons: [
        "relatividade-do-tempo-e-das-distancias",
        "transformacao-de-lorentz",
        "efeito-doppler-relativistico",
        "momento-e-energia-relativisticos",
      ].map(f4),
    },
    {
      title: "Quântica",
      symbol: "ψ",
      lessons: ["propriedades-dos-fotons", "radiacao-do-corpo-negro-e-espalhamento-compton", "dualidade-onda-particula-e-a-funcao-de-onda"].map(f4),
    },
  ];
}

// ---------------------------------------------------------------- Cálculo

export type UfscExtras = { aproximacaoDeFuncoes: Lesson; fourierTopicosAvancados: Lesson };

const LIMITES = ["introducao-aos-limites", "como-sair-de-indeterminacoes", "limites-fundamentais", "continuidade", "assintotas"];
const DERIVADAS = ["introducao-as-derivadas", "derivadas-de-funcoes", "tecnicas-de-derivacao", "derivadas-laterais-e-diferenciabilidade"];
const APLICACAO_DERIVADAS = [
  "regra-de-lhopital",
  "reta-tangente",
  "taxa-de-variacao-e-taxas-relacionadas",
  "crescimento-e-decrescimento",
  "esboco-de-grafico",
  "otimizacao",
  "teorema-do-valor-medio",
];
const DUPLAS = [
  "introducao-as-integrais-duplas",
  "metodos-de-resolucao-de-integrais-duplas-parte-1",
  "metodos-de-resolucao-de-integrais-duplas-parte-2",
  "aplicacoes-de-integrais-duplas",
];
const TRIPLAS = ["introducao-as-integrais-triplas", "metodos-de-resolucao-de-integrais-triplas", "aplicacao-de-integrais-triplas"];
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
];
const LINHA = [
  "parametrizacao-de-curvas-para-integrais-de-linha",
  "integral-de-linha-caso-escalar",
  "integral-de-linha-caso-vetorial",
  "teorema-de-green",
  "campo-conservativo",
  "aplicacao-da-integral-de-linha",
];
const SUPERFICIE = ["parametrizacao-de-superficies", "integral-de-superficie-metodo-direto", "teorema-de-stokes", "teorema-de-gauss"];
const EDO2 = [
  "edo-de-2a-ordem-homogenea",
  "edo-de-2a-ordem-nao-homogenea",
  "edo-de-2a-ordem-conceitos-adicionais",
  "edo-de-ordem-superior",
  "aplicacao-de-edo-de-segunda-ordem",
];
const LAPLACE = [
  "calculo-de-transformadas-de-funcoes-1",
  "calculo-de-transformadas-de-funcoes-2",
  "transformadas-inversas",
  "transformadas-topicos-adicionais",
  "edo-com-transformada-de-laplace",
];
const SERIES = [
  "calculo-do-limite-de-uma-sequencia",
  "introducao-as-series",
  "criterios-para-convergencia-de-series-parte-1",
  "criterios-para-convergencia-de-series-parte-2",
];
const POTENCIA = ["series-de-potencia", "serie-de-taylor-e-de-maclaurin", "solucoes-de-edos-por-series"];
const APLICACAO_INTEGRAIS = ["calculo-de-areas", "calculo-de-volumes", "comprimento-de-arco"];

const edoOf = (find: FindLesson) => f(find, "uerj-equacoes-diferenciais");

export function preCalculoUfscModules(find: FindLesson): Module[] {
  return [
    {
      title: "Pré-Cálculo",
      symbol: "f(x)",
      lessons: ["conjuntos", "polinomios", "trigonometria", "equacoes", "funcoes", "inequacoes"].map(f(find, "uerj-calculo-1")),
    },
  ];
}

export function calculoAUfscModules(find: FindLesson, extras: UfscExtras): Module[] {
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
    { title: "Limites", symbol: "∞", lessons: LIMITES.map(c1) },
    { title: "Derivadas", symbol: "x'", lessons: DERIVADAS.map(c1) },
    { title: "Aplicação de Derivadas", symbol: "dx", lessons: [...APLICACAO_DERIVADAS.map(c1), extras.aproximacaoDeFuncoes] },
    {
      title: "Integrais",
      symbol: "∫",
      lessons: ["introducao-a-integral", "teorema-fundamental-do-calculo", "metodos-de-integracao-parte-1", "soma-de-riemann"].map(c1),
    },
    { title: "Aplicação de Integrais", symbol: "∫dV", lessons: [find("uerj-calculo-2", "calculo-de-areas")] },
  ];
}

export function calculoBUfscModules(find: FindLesson): Module[] {
  const c1 = f(find, "uerj-calculo-1");
  const c2 = f(find, "uerj-calculo-2");
  const c3 = f(find, "uerj-calculo-3");
  return [
    {
      title: "Integrais",
      symbol: "∫",
      lessons: ["introducao-a-integral", "teorema-fundamental-do-calculo", "tecnicas-de-integracao", "integrais-improprias"].map(c1),
    },
    {
      title: "Aplicação de Integrais",
      symbol: "∫dV",
      lessons: [...APLICACAO_INTEGRAIS.map(c2), find("puc-rio-calculo-b-mat1158", "aplicacoes-da-integral")],
    },
    {
      title: "Funções de Várias Variáveis",
      symbol: "(x,y)",
      lessons: [
        ...VV_BASE,
        "plano-tangente",
        "reta-tangente-varias-variaveis",
        "pontos-criticos-de-funcoes-de-varias-variaveis",
        "maximo-e-minimo-globais-de-funcoes-de-varias-variaveis",
        "multiplicadores-de-lagrange",
      ].map(c2),
    },
    { title: "Integrais Duplas", symbol: "∬", lessons: DUPLAS.map(c3) },
    { title: "Integrais Triplas", symbol: "∭", lessons: TRIPLAS.map(c3) },
  ];
}

export function calculoCUfscModules(find: FindLesson): Module[] {
  const c2 = f(find, "uerj-calculo-2");
  const c3 = f(find, "uerj-calculo-3");
  const edo = edoOf(find);
  return [
    { title: "Funções Vetoriais", symbol: "F", lessons: ["introducao-as-funcoes-vetoriais", "derivadas-de-funcoes-vetoriais"].map(c3) },
    {
      title: "Curvas e Superfícies",
      symbol: "r(t)",
      lessons: [
        "introducao-as-curvas",
        "parametrizacao-de-curvas",
        "aplicacoes-de-parametrizacao-de-curvas",
        "derivada-de-vetores-e-aplicacoes",
        "integral-de-vetores-e-aplicacoes",
        "retas-e-planos-relativos-as-curvas",
      ].map(c3),
    },
    { title: "Funções de Várias Variáveis", symbol: "(x,y)", lessons: ["derivadas-parciais-e-vetor-gradiente", "derivadas-direcionais"].map(c2) },
    { title: "Integrais de Linha", symbol: "∮", lessons: LINHA.map(c3) },
    { title: "Integrais de Superfície", symbol: "∯", lessons: [...SUPERFICIE, "aplicacao-de-integrais-de-superficie"].map(c3) },
    {
      title: "EDO de 1ª Ordem",
      symbol: "y'",
      lessons: ["introducao-as-edos-de-1a-ordem", "edos-de-1a-ordem-classicas", "outras-edos-de-1a-ordem"].map(edo),
    },
    { title: "EDO de 2ª Ordem", symbol: "y''", lessons: EDO2.map(edo) },
    {
      title: "Transformada de Laplace",
      symbol: "ℒ",
      lessons: ["calculo-de-transformadas-de-funcoes-1", "calculo-de-transformadas-de-funcoes-2", "transformadas-inversas", "edo-com-transformada-de-laplace"].map(edo),
    },
  ];
}

export function calculoDUfscModules(find: FindLesson, extras: UfscExtras): Module[] {
  const c4 = f(find, "ufrj-calculo-4");
  return [
    { title: "Sequências e Séries", symbol: "aₙ", lessons: SERIES.map(c4) },
    { title: "Série de Potência", symbol: "Σ", lessons: POTENCIA.map(c4) },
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

export function calculo1UfscModules(find: FindLesson, extras: UfscExtras): Module[] {
  const c1 = f(find, "uerj-calculo-1");
  return [
    { title: "Pré-Cálculo", symbol: "f(x)", lessons: [c1("funcoes")] },
    { title: "Limites", symbol: "∞", lessons: LIMITES.map(c1) },
    { title: "Derivadas", symbol: "x'", lessons: DERIVADAS.map(c1) },
    { title: "Aplicação de Derivadas", symbol: "dx", lessons: [...APLICACAO_DERIVADAS.map(c1), extras.aproximacaoDeFuncoes] },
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
  ];
}

export function calculo2UfscModules(find: FindLesson): Module[] {
  const c2 = f(find, "uerj-calculo-2");
  const edo = edoOf(find);
  return [
    { title: "Aplicação de Integrais", symbol: "∫dV", lessons: APLICACAO_INTEGRAIS.map(c2) },
    {
      title: "Funções de Várias Variáveis",
      symbol: "(x,y)",
      lessons: [
        ...VV_BASE,
        "plano-tangente",
        "derivadas-direcionais",
        "pontos-criticos-de-funcoes-de-varias-variaveis",
        "maximo-e-minimo-globais-de-funcoes-de-varias-variaveis",
        "multiplicadores-de-lagrange",
        "aproximacao-de-funcoes-de-varias-variaveis",
      ].map(c2),
    },
    {
      title: "EDO de 1ª Ordem",
      symbol: "y'",
      lessons: ["introducao-as-edos-de-1a-ordem", "edos-de-1a-ordem-classicas", "modelagens-de-edo-de-1a-ordem"].map(edo),
    },
    { title: "EDO de 2ª Ordem", symbol: "y''", lessons: EDO2.map(edo) },
    { title: "Transformada de Laplace", symbol: "ℒ", lessons: LAPLACE.map(edo) },
  ];
}

export function calculo3UfscModules(find: FindLesson): Module[] {
  const c2 = f(find, "uerj-calculo-2");
  const c3 = f(find, "uerj-calculo-3");
  return [
    { title: "Integrais Duplas", symbol: "∬", lessons: DUPLAS.map(c3) },
    { title: "Integrais Triplas", symbol: "∭", lessons: TRIPLAS.map(c3) },
    { title: "Funções de Várias Variáveis", symbol: "(x,y)", lessons: [...VV_BASE, "derivadas-direcionais"].map(c2) },
    { title: "Funções Vetoriais", symbol: "F", lessons: ["introducao-as-funcoes-vetoriais", "derivadas-de-funcoes-vetoriais"].map(c3) },
    {
      title: "Curvas e Superfícies",
      symbol: "r(t)",
      lessons: [
        "superficies-planos-cilindros-e-quadricas",
        "introducao-as-curvas",
        "parametrizacao-de-curvas",
        "aplicacoes-de-parametrizacao-de-curvas",
        "derivada-de-vetores-e-aplicacoes",
        "integral-de-vetores-e-aplicacoes",
        "retas-e-planos-relativos-as-curvas",
      ].map(c3),
    },
    { title: "Integrais de Linha", symbol: "∮", lessons: LINHA.map(c3) },
    { title: "Integrais de Superfície", symbol: "∯", lessons: SUPERFICIE.map(c3) },
  ];
}

export function seriesEdUfscModules(find: FindLesson): Module[] {
  const c4 = f(find, "ufrj-calculo-4");
  const edo = edoOf(find);
  return [
    { title: "Sequências e Séries", symbol: "aₙ", lessons: SERIES.map(c4) },
    {
      title: "EDO de 1ª Ordem",
      symbol: "y'",
      lessons: ["introducao-as-edos-de-1a-ordem", "edos-de-1a-ordem-classicas", "modelagens-de-edo-de-1a-ordem", "outras-edos-de-1a-ordem"].map(edo),
    },
    { title: "EDO de 2ª Ordem", symbol: "y''", lessons: EDO2.map(edo) },
    { title: "Série de Potência", symbol: "Σ", lessons: POTENCIA.map(c4) },
    {
      title: "Sistema de EDO",
      symbol: "x'",
      lessons: ["introducao-aos-sistemas-de-edos", "sistema-de-edo-homogeneo", "sistema-de-edo-nao-homogeneo"].map(edo),
    },
    { title: "Transformada de Laplace", symbol: "ℒ", lessons: LAPLACE.map(edo) },
  ];
}
