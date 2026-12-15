import type { Module } from "../index";
import type { Lesson, LessonExercise } from "../types";

import { razaoEProporcao } from "./razao-e-proporcao";

/**
 * Matérias de matemática da Estácio (UNESA), na divisão de aulas da Estácio,
 * montadas com aulas que já existem. As matérias "Semana do Cálculo" juntam
 * várias aulas numa só (merge). Só Razão e Proporção foi escrita para a
 * Estácio.
 */
type FindLesson = (courseSlug: string, lessonSlug: string) => Lesson;

/** Junta aulas numa só: seções em sequência e exercícios somados por nível. */
export function merge(slug: string, title: string, summary: string, parts: Lesson[]): Lesson {
  const levels = [0, 1, 2, 3].map((level) =>
    parts.flatMap((part) => part.exercises[level] ?? []),
  ) as [LessonExercise[], LessonExercise[], LessonExercise[], LessonExercise[]];
  return {
    slug,
    title,
    summary,
    goals: [...new Set(parts.flatMap((part) => part.goals))],
    // o id da seção vira âncora na página: prefixo para não repetir entre aulas
    sections: parts.flatMap((part) =>
      part.sections.map((section) => ({ ...section, id: `${part.slug}-${section.id}` })),
    ),
    exercises: levels,
    moreTopics: [...new Set(parts.flatMap((part) => part.moreTopics))],
  };
}

const named = (lesson: Lesson, title: string): Lesson => ({ ...lesson, title });

function pick(find: FindLesson) {
  return {
    mb: (slug: string) => find("ufrj-pre-calculo", slug),
    c1: (slug: string) => find("uerj-calculo-1", slug),
    c2: (slug: string) => find("uerj-calculo-2", slug),
    c3: (slug: string) => find("uerj-calculo-3", slug),
    edo: (slug: string) => find("uerj-equacoes-diferenciais", slug),
    c4: (slug: string) => find("ufrj-calculo-4", slug),
  };
}

const PRE = { title: "Pré-Cálculo", symbol: "f(x)" };

/** Matemática Básica. */
export function matematicaBasicaModules(find: FindLesson): Module[] {
  const { mb } = pick(find);
  return [
    {
      title: "Matemática Básica",
      symbol: "√x",
      lessons: [
        named(mb("numeros-decimais-e-fracoes"), "Números decimais e frações"),
        named(mb("algebra"), "Potenciação e Radiciação"),
        razaoEProporcao,
        named(mb("porcentagem-e-juros"), "Porcentagem e Juros"),
        named(mb("vetores-matrizes-e-sistemas"), "Vetores, Matrizes e Sistemas Lineares"),
        named(mb("triangulos"), "Triângulos e suas propriedades"),
        named(mb("funcoes"), "Introdução às Funções"),
      ],
    },
  ];
}

/** Pré-Cálculo. */
export function preCalculoModules(find: FindLesson): Module[] {
  const { c1 } = pick(find);
  return [{ ...PRE, lessons: ["polinomios", "trigonometria", "equacoes", "funcoes", "inequacoes"].map(c1) }];
}

/** Limites, Derivadas e Integrais (Semana do Cálculo). */
export function limitesDerivadasIntegraisModules(find: FindLesson): Module[] {
  const { c1, c2 } = pick(find);
  return [
    {
      title: "Limites - Semana do Cálculo",
      symbol: "lim",
      lessons: [
        merge("propriedades-e-continuidade", "Propriedades e Continuidade", "A ideia de limite, limites laterais, limites fundamentais e continuidade.", [
          c1("introducao-aos-limites"),
          c1("limites-fundamentais"),
          c1("continuidade"),
        ]),
        merge("indeterminacoes-e-assintotas", "Indeterminações e Assíntotas", "Como sair de indeterminações e como achar assíntotas.", [
          c1("como-sair-de-indeterminacoes"),
          c1("assintotas"),
        ]),
      ],
    },
    {
      title: "Derivadas - Semana do Cálculo",
      symbol: "f'(x)",
      lessons: [
        merge("introducao-a-derivadas", "Introdução a Derivadas", "O que é a derivada e as derivadas das funções básicas.", [
          c1("introducao-as-derivadas"),
          c1("derivadas-de-funcoes"),
        ]),
        named(c1("tecnicas-de-derivacao"), "Regras de Derivação"),
        merge("aplicacoes-de-derivadas", "Aplicações de Derivadas", "Taxas de variação, crescimento, esboço de gráfico e otimização.", [
          c1("taxa-de-variacao-e-taxas-relacionadas"),
          c1("crescimento-e-decrescimento"),
          c1("esboco-de-grafico"),
          c1("otimizacao"),
        ]),
      ],
    },
    {
      title: "Integrais - Semana do Cálculo",
      symbol: "∫",
      lessons: [
        merge("introducao-as-integrais", "Introdução às Integrais", "Primitivas, integral definida e Teorema Fundamental do Cálculo.", [
          c1("introducao-a-integral"),
          c1("teorema-fundamental-do-calculo"),
        ]),
        merge("tecnicas-de-integracao-e-aplicacoes", "Técnicas de Integração e Aplicações", "Substituição, partes, frações parciais, áreas e volumes.", [
          c1("metodos-de-integracao-parte-1"),
          c1("tecnicas-de-integracao"),
          c2("calculo-de-areas"),
          c2("calculo-de-volumes"),
        ]),
      ],
    },
  ];
}

/** EDO e Transformada de Laplace (Semana do Cálculo). */
export function edoELaplaceModules(find: FindLesson): Module[] {
  const { edo } = pick(find);
  return [
    {
      title: "EDOs de 1ª Ordem - Semana do Cálculo",
      symbol: "y'",
      lessons: [
        named(edo("introducao-as-edos-de-1a-ordem"), "Introdução a EDOs"),
        merge("calculo-de-edos-e-modelagem", "Cálculo de EDOs e Modelagem", "Separáveis, lineares e modelagem com EDOs de 1ª ordem.", [
          edo("edos-de-1a-ordem-classicas"),
          edo("modelagens-de-edo-de-1a-ordem"),
        ]),
      ],
    },
    {
      title: "EDOs de 2ª Ordem - Semana do Cálculo",
      symbol: "y''",
      lessons: [
        named(edo("edo-de-2a-ordem-homogenea"), "EDOs Homogêneas"),
        named(edo("edo-de-2a-ordem-nao-homogenea"), "EDOs Não-Homogêneas"),
      ],
    },
    {
      title: "Transformada de Laplace - Semana do Cálculo",
      symbol: "ℒ",
      lessons: [
        merge("introducao-e-calculo-da-transformada-de-laplace", "Introdução e Cálculo da Transformada de Laplace", "Definição, tabela e propriedades da Transformada de Laplace.", [
          edo("calculo-de-transformadas-de-funcoes-1"),
          edo("calculo-de-transformadas-de-funcoes-2"),
        ]),
        named(edo("transformadas-inversas"), "Transformada Inversa"),
      ],
    },
  ];
}

/** Funções Vetoriais, de Várias Variáveis e Integrais Múltiplas (Semana do Cálculo). */
export function funcoesVetoriaisEIntegraisMultiplasModules(find: FindLesson): Module[] {
  const { c2, c3 } = pick(find);
  return [
    {
      title: "Funções Vetoriais e Funções de Várias Variáveis - Semana do Cálculo",
      symbol: "r(t)",
      lessons: [
        merge("funcoes-vetoriais", "Funções Vetoriais", "Curvas parametrizadas, derivada e integral de funções vetoriais.", [
          c3("introducao-as-curvas"),
          c3("parametrizacao-de-curvas"),
          c3("derivada-de-vetores-e-aplicacoes"),
        ]),
        merge("funcoes-de-varias-variaveis", "Funções de Várias Variáveis", "Domínio, derivadas parciais, gradiente, regra da cadeia e pontos críticos.", [
          c2("introducao-as-funcoes-de-varias-variaveis"),
          c2("derivadas-parciais-e-vetor-gradiente"),
          c2("regra-da-cadeia"),
          c2("pontos-criticos-de-funcoes-de-varias-variaveis"),
        ]),
      ],
    },
    {
      title: "Integrais Múltiplas - Semana do Cálculo",
      symbol: "∬",
      lessons: [
        merge("integrais-duplas", "Integrais Duplas", "Integrais duplas em retângulos e regiões gerais e em coordenadas polares.", [
          c3("introducao-as-integrais-duplas"),
          c3("metodos-de-resolucao-de-integrais-duplas-parte-1"),
          c3("metodos-de-resolucao-de-integrais-duplas-parte-2"),
        ]),
        merge("integrais-triplas", "Integrais Triplas", "Integrais triplas em coordenadas cartesianas, cilíndricas e esféricas.", [
          c3("introducao-as-integrais-triplas"),
          c3("metodos-de-resolucao-de-integrais-triplas"),
        ]),
      ],
    },
    {
      title: "Cálculo Vetorial - Semana do Cálculo",
      symbol: "∮",
      lessons: [
        merge("integrais-de-linha", "Integrais de Linha", "Integrais de linha escalares e vetoriais, Green e campos conservativos.", [
          c3("integral-de-linha-caso-escalar"),
          c3("integral-de-linha-caso-vetorial"),
          c3("teorema-de-green"),
          c3("campo-conservativo"),
        ]),
        // "Divergentes": o divergente e o Teorema da Divergência (Gauss)
        named(c3("teorema-de-gauss"), "Divergentes"),
      ],
    },
  ];
}

/** Bases Matemáticas para Engenharia. */
export function basesMatematicasModules(find: FindLesson): Module[] {
  const { c1 } = pick(find);
  return [
    { ...PRE, lessons: ["polinomios", "trigonometria", "equacoes", "funcoes"].map(c1) },
    {
      title: "Limites",
      symbol: "∞",
      lessons: [
        "introducao-aos-limites",
        "como-sair-de-indeterminacoes",
        "limites-fundamentais",
        "continuidade",
        "assintotas",
      ].map(c1),
    },
  ];
}

/** Análise das Variações. */
export function analiseDasVariacoesModules(find: FindLesson): Module[] {
  const { c1 } = pick(find);
  return [{ ...PRE, lessons: ["polinomios", "trigonometria", "equacoes", "funcoes"].map(c1) }];
}

/** Cálculo Diferencial e Integral I. */
export function cdi1Modules(find: FindLesson): Module[] {
  const { c1, c2 } = pick(find);
  return [
    {
      title: "Derivadas",
      symbol: "x'",
      lessons: ["introducao-as-derivadas", "derivadas-de-funcoes", "tecnicas-de-derivacao"].map(c1),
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
    {
      title: "Aplicação de Integrais",
      symbol: "∫dV",
      lessons: ["calculo-de-areas", "calculo-de-volumes", "comprimento-de-arco"].map(c2),
    },
  ];
}

/** Cálculo Diferencial e Integral II. */
export function cdi2Modules(find: FindLesson): Module[] {
  const { c2, c3 } = pick(find);
  return [
    {
      title: "Curvas e Superfícies",
      symbol: "r(t)",
      lessons: [
        "introducao-as-curvas",
        "parametrizacao-de-curvas",
        "derivada-de-vetores-e-aplicacoes",
        "integral-de-vetores-e-aplicacoes",
      ].map(c3),
    },
    {
      title: "Funções de Várias Variáveis",
      symbol: "(x,y)",
      lessons: ["derivadas-parciais-e-vetor-gradiente", "regra-da-cadeia"].map(c2),
    },
    {
      title: "Integrais Duplas",
      symbol: "∬",
      lessons: [
        "introducao-as-integrais-duplas",
        "metodos-de-resolucao-de-integrais-duplas-parte-1",
        "metodos-de-resolucao-de-integrais-duplas-parte-2",
      ].map(c3),
    },
    {
      title: "Integrais Triplas",
      symbol: "∭",
      lessons: ["introducao-as-integrais-triplas", "metodos-de-resolucao-de-integrais-triplas"].map(c3),
    },
    {
      title: "Integrais de Linha",
      symbol: "∮",
      lessons: [
        // a Parametrização de Curvas aparece de novo aqui: endereço próprio
        "parametrizacao-de-curvas-para-integrais-de-linha",
        "integral-de-linha-caso-escalar",
        "integral-de-linha-caso-vetorial",
        "teorema-de-green",
        "campo-conservativo",
      ].map(c3),
    },
  ];
}

/** Cálculo Diferencial e Integral III. */
export function cdi3Modules(find: FindLesson): Module[] {
  const { edo, c4 } = pick(find);
  return [
    {
      title: "EDO de 1ª Ordem",
      symbol: "y'",
      lessons: ["introducao-as-edos-de-1a-ordem", "edos-de-1a-ordem-classicas"].map(edo),
    },
    {
      title: "EDO de 2ª Ordem",
      symbol: "y''",
      lessons: [
        "edo-de-2a-ordem-homogenea",
        "edo-de-2a-ordem-nao-homogenea",
        "edo-de-2a-ordem-conceitos-adicionais",
        "edo-de-ordem-superior",
      ].map(edo),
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
      lessons: ["calculo-do-limite-de-uma-sequencia", "introducao-as-series"].map(c4),
    },
    { title: "Série de Fourier e EDP", symbol: "uₓₓ", lessons: [c4("serie-de-fourier")] },
  ];
}
