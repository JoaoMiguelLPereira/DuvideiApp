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

// ---------------------------------------------------------------- Física

export function fisica1UfjfModules(find: FindLesson): Module[] {
  const f1 = f(find, "ufrj-fisica-1");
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
    { title: "Cinemática Angular", symbol: "ω", lessons: ["movimento-circular-uniforme", "movimento-circular-acelerado"].map(f1) },
    { title: "Dinâmica de Rotação", symbol: "I", lessons: ["momento-de-inercia", "torque", "momento-angular"].map(f1) },
  ];
}

export function fisica2UfjfModules(find: FindLesson): Module[] {
  const f2 = f(find, "ufrj-fisica-2");
  return [
    {
      title: "Gravitação",
      symbol: "G",
      lessons: ["forca-e-campo-gravitacional", "orbitas-circulares", "energia-em-orbitas-circulares", "leis-de-kepler"].map((slug) =>
        find("ufrrj-fisica-2", slug),
      ),
    },
    { title: "Fluidos", symbol: "ρ", lessons: ["introducao-aos-fluidos", "pressao-hidrostatica-e-empuxo", "hidrodinamica"].map(f2) },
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

export function fisica3UfjfModules(find: FindLesson): Module[] {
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
        "inducao",
        "circuitos-com-indutores",
        "circuitos-ca",
      ].map(f3),
    },
    { title: "Ondas Eletromagnéticas e Luz", symbol: "c", lessons: [f3("introducao-a-ondas-eletromagneticas")] },
  ];
}

export function fisica4UfjfModules(find: FindLesson, optica: { espelhos: Lesson; refracao: Lesson }): Module[] {
  const f4 = f(find, "ufrj-fisica-4");
  return [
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
    { title: "Fenômenos da Luz", symbol: "θ", lessons: [f4("refracao-e-reflexao")] },
    { title: "Óptica Geométrica", symbol: "n", lessons: [optica.espelhos, optica.refracao] },
    {
      title: "Óptica Física",
      symbol: "a",
      lessons: ["interferencia", "interferencia-em-filmes-finos", "difracao", "difracao-por-multiplas-fendas", "redes-de-difracao"].map(f4),
    },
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
    {
      title: "Relatividade",
      symbol: "γ",
      lessons: ["relatividade-do-tempo-e-das-distancias", "transformacao-de-lorentz", "momento-e-energia-relativisticos"].map(f4),
    },
  ];
}
