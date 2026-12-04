import type { Module } from "../index";
import type { Lesson } from "../types";

import { part } from "./partes";

/**
 * Cálculo IA da UFF, na divisão de aulas da UFF, montado só com o conteúdo
 * que já existe (UFRJ e geral). Aulas da UFF sem conteúdo aqui ainda
 * (Lógica, Conjuntos, Teorema do Valor Médio e Aproximação de Funções)
 * ficam de fora até serem escritas.
 */
export function calculo1aModules(lessons: {
  /** aulas da UFRJ já com as explicações dos exercícios */
  ufrj: (courseSlug: string, lessonSlug: string) => Lesson;
  derivadas: Lesson;
  integrais: Lesson;
}): Module[] {
  const c1 = (slug: string) => lessons.ufrj("ufrj-calculo-1", slug);
  const pre = (slug: string) => lessons.ufrj("ufrj-pre-calculo", slug);
  const limites = c1("limites");
  const ddf = c1("derivadas-de-funcoes");
  const esboco = c1("esboco-de-grafico");
  const { derivadas, integrais } = lessons;

  return [
    {
      title: "Pré-Cálculo",
      symbol: "f(x)",
      lessons: [
        pre("polinomios"),
        pre("trigonometria"),
        pre("equacoes"),
        { ...pre("funcoes"), title: "Funções" },
        pre("inequacoes"),
      ],
    },
    {
      title: "Limites",
      symbol: "∞",
      lessons: [
        part({
          slug: "introducao-aos-limites",
          title: "Introdução aos Limites",
          summary: "O que o limite diz sobre o gráfico e os limites laterais.",
          goals: [
            "entender o que um limite diz sobre o gráfico",
            "usar limites laterais para decidir se o limite existe",
          ],
          sections: [
            { from: limites, id: "a-ideia" },
            { from: limites, id: "laterais" },
          ],
          exercises: [{ from: limites, at: ["0.0", "0.2"] }],
          moreTopics: limites.moreTopics,
        }),
        part({
          slug: "como-sair-de-indeterminacoes",
          title: "Como sair de indeterminações",
          summary: "Fatorar, racionalizar e simplificar quando aparece 0/0.",
          goals: ["resolver indeterminações fatorando e racionalizando"],
          sections: [{ from: limites, id: "calculando" }],
          exercises: [{ from: limites, at: ["0.1", "1.0", "3.0", "3.1"] }],
          moreTopics: limites.moreTopics,
        }),
        part({
          slug: "limites-fundamentais",
          title: "Limites Fundamentais",
          summary:
            "O limite trigonométrico fundamental, o do número e e o confronto.",
          goals: ["usar os limites fundamentais e o teorema do confronto"],
          sections: [{ from: limites, id: "fundamentais" }],
          exercises: [{ from: limites, at: ["1.2", "2.2"] }],
          moreTopics: limites.moreTopics,
        }),
        part({
          slug: "continuidade",
          title: "Continuidade",
          summary:
            "Quando a função não tem saltos nem buracos, e o que isso garante.",
          goals: [
            "decidir se uma função é contínua em um ponto",
            "ajustar constantes para tornar uma função contínua",
          ],
          sections: [{ from: limites, id: "continuidade" }],
          exercises: [{ from: limites, at: ["2.1", "3.2"] }],
          moreTopics: limites.moreTopics,
        }),
        part({
          slug: "assintotas",
          title: "Assíntotas",
          summary:
            "Limites no infinito e infinitos, e as assíntotas que eles revelam.",
          goals: [
            "calcular limites no infinito",
            "achar assíntotas verticais e horizontais",
          ],
          sections: [{ from: limites, id: "infinito" }],
          exercises: [{ from: limites, at: ["1.1", "1.3", "2.0"] }],
          moreTopics: limites.moreTopics,
        }),
      ],
    },
    {
      title: "Derivadas",
      symbol: "x′",
      lessons: [
        part({
          slug: "introducao-as-derivadas",
          title: "Introdução às Derivadas",
          summary:
            "A derivada como inclinação da tangente e a definição por limite.",
          goals: [
            "entender a derivada como taxa e inclinação",
            "derivar pela definição",
          ],
          sections: [{ from: derivadas, id: "definicao" }],
          exercises: [{ from: ddf, at: ["0.1", "1.1", "2.1"] }],
          moreTopics: ddf.moreTopics,
        }),
        part({
          slug: "derivadas-de-funcoes",
          title: "Derivadas de funções",
          summary:
            "A tabela de derivadas e as regras da soma, do produto e do quociente.",
          goals: [
            "derivar com a tabela",
            "usar as regras do produto e do quociente",
          ],
          sections: [
            { from: derivadas, id: "regras" },
            {
              from: ddf,
              id: "tabela",
              title: "Derivadas que se usam o tempo todo",
              blocks: [0],
            },
          ],
          exercises: [
            { from: ddf, at: ["0.0", "0.2", "0.3"] },
            { from: derivadas, at: ["0.0", "0.2", "1.0"] },
          ],
          moreTopics: ddf.moreTopics,
        }),
        c1("tecnicas-de-derivacao"),
        part({
          slug: "derivadas-laterais-e-diferenciabilidade",
          title: "Derivadas Laterais e Diferenciabilidade",
          summary:
            "Bicos, derivadas laterais e a relação entre derivável e contínua.",
          goals: [
            "calcular derivadas laterais",
            "decidir se uma função é derivável em um ponto",
          ],
          sections: [
            {
              from: ddf,
              id: "tabela",
              title: "Derivadas laterais e diferenciabilidade",
              blocks: [1],
            },
          ],
          exercises: [{ from: ddf, at: ["2.0", "2.3", "3.0", "3.1"] }],
          moreTopics: ddf.moreTopics,
        }),
        part({
          slug: "primitivas",
          title: "Primitivas",
          summary: "O caminho de volta da derivada e a tabela de primitivas.",
          goals: [
            "achar primitivas pela tabela",
            "conferir a resposta derivando",
          ],
          sections: [{ from: integrais, id: "primitivas" }],
          exercises: [{ from: integrais, at: ["0.0", "0.2"] }],
          moreTopics: integrais.moreTopics,
        }),
      ],
    },
    {
      title: "Aplicação de derivadas",
      symbol: "dx",
      lessons: [
        c1("regra-de-lhopital"),
        part({
          slug: "reta-tangente",
          title: "Reta Tangente",
          summary: "A equação da reta tangente e da reta normal a uma curva.",
          goals: ["achar a reta tangente e a normal em um ponto"],
          sections: [{ from: ddf, id: "definicao" }],
          exercises: [
            { from: derivadas, at: ["0.1"] },
            {
              from: ddf,
              at: [
                "0.4",
                "1.0",
                "1.2",
                "1.3",
                "1.4",
                "2.2",
                "2.4",
                "3.2",
                "3.3",
                "3.4",
              ],
            },
          ],
          moreTopics: ddf.moreTopics,
        }),
        {
          ...c1("taxa-de-variacao-e-taxas-relacionadas"),
          title: "Taxa de Variação e Taxa Relacionada",
        },
        part({
          slug: "crescimento-e-decrescimento",
          title: "Crescimento e Decrescimento",
          summary:
            "O sinal de f′ e f″: crescimento, extremos locais e concavidade.",
          goals: [
            "achar intervalos de crescimento e decrescimento",
            "classificar pontos críticos",
            "estudar a concavidade",
          ],
          sections: [{ from: derivadas, id: "graficos" }],
          exercises: [
            { from: esboco, at: ["0.0", "0.2", "0.3", "3.3"] },
            { from: derivadas, at: ["1.2"] },
          ],
          moreTopics: esboco.moreTopics,
        }),
        part({
          slug: "esboco-de-grafico",
          title: "Esboço de Gráfico",
          summary:
            "O roteiro completo: domínio, assíntotas, f′, f″ e o desenho.",
          goals: ["esboçar o gráfico de uma função seguindo o roteiro"],
          sections: [
            { from: esboco, id: "roteiro" },
            { from: esboco, id: "exemplo" },
          ],
          exercises: [
            {
              from: esboco,
              at: [
                "0.1",
                "0.4",
                "1.0",
                "1.1",
                "1.2",
                "1.3",
                "2.0",
                "2.1",
                "2.2",
                "3.0",
                "3.1",
                "3.2",
                "3.4",
              ],
            },
          ],
          moreTopics: esboco.moreTopics,
        }),
        part({
          slug: "otimizacao",
          title: "Otimização",
          summary: "Máximos e mínimos absolutos e problemas de otimização.",
          goals: [
            "achar extremos absolutos em um intervalo fechado",
            "montar e resolver problemas de otimização",
          ],
          sections: [
            {
              from: derivadas,
              id: "otimizacao",
              title: "Otimização",
              blocks: [0, 1],
            },
          ],
          exercises: [
            { from: esboco, at: ["1.4", "2.3", "2.4"] },
            { from: derivadas, at: ["2.2", "3.1"] },
          ],
          moreTopics: derivadas.moreTopics,
        }),
      ],
    },
    {
      title: "Polinômio de Taylor",
      symbol: "Pₙ",
      lessons: [
        {
          ...lessons.ufrj("ufrj-calculo-4", "serie-de-taylor-e-de-maclaurin"),
          title: "Polinômio de Taylor de Uma Variável",
        },
      ],
    },
    {
      title: "Integrais",
      symbol: "∫",
      lessons: [
        part({
          slug: "introducao-a-integral",
          title: "Introdução à Integral",
          summary: "A integral definida como área, pela soma de Riemann.",
          goals: [
            "entender a integral como área com sinal",
            "montar uma soma de Riemann",
          ],
          sections: [{ from: integrais, id: "definida" }],
          exercises: [{ from: integrais, at: ["0.1"] }],
          moreTopics: integrais.moreTopics,
        }),
        c1("teorema-fundamental-do-calculo"),
        c1("metodos-de-integracao-parte-1"),
      ],
    },
  ];
}
