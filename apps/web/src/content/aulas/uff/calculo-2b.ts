import type { Module } from "../index";
import type { Lesson } from "../types";

import { part } from "./partes";

/**
 * Cálculo IIB da UFF, na divisão de aulas da UFF, montado só com o conteúdo
 * que já existe (Cálculo 3, Álgebra Linear e Cálculo 4). Ficam de fora até
 * serem escritas: Funções de Três Variáveis, Limites: Técnicas de Resolução,
 * Continuidade, Diferenciabilidade, Reta Tangente, Reta Normal, Máximo e
 * Mínimo Globais, Aproximação de Funções de Várias Variáveis, Taylor de duas
 * e três variáveis e todo o bloco de Funções Vetoriais.
 */
export function calculo2bModules(lessons: {
  /** aulas da UFRJ já com as explicações dos exercícios */
  ufrj: (courseSlug: string, lessonSlug: string) => Lesson;
}): Module[] {
  const parciais = lessons.ufrj("ufrj-calculo-3", "derivadas-parciais");
  const gradiente = lessons.ufrj("ufrj-calculo-3", "gradiente-e-otimizacao");
  const vetores = lessons.ufrj("ufrj-algebra-linear", "vetores-no-plano-e-no-espaco");
  const diagonalizacao = lessons.ufrj("ufrj-algebra-linear", "diagonalizacao-aplicacoes");

  return [
    {
      title: "Curvas e superfícies",
      symbol: "x²",
      lessons: [
        part({
          slug: "conicas",
          title: "Cônicas",
          summary: "Formas quadráticas, rotação de eixos e classificação de cônicas.",
          goals: [
            "escrever a matriz de uma forma quadrática",
            "classificar uma cônica pelos autovalores",
          ],
          sections: [{ from: diagonalizacao, id: "conicas" }],
          exercises: [
            { from: diagonalizacao, at: ["0.3", "0.4", "1.2", "1.3", "2.2", "3.4"] },
          ],
          moreTopics: diagonalizacao.moreTopics,
        }),
        part({
          slug: "superficies-planos-cilindros-e-quadricas",
          title: "Superfícies - Planos, Cilindros e Quádricas",
          summary: "Equação do plano, distâncias e ângulos entre planos.",
          goals: [
            "achar a equação de um plano",
            "calcular distância de ponto a plano e ângulo entre planos",
          ],
          sections: [{ from: vetores, id: "retas-planos" }],
          exercises: [{ from: vetores, at: ["1.4", "2.0", "2.2", "2.3", "3.3"] }],
          moreTopics: vetores.moreTopics,
        }),
      ],
    },
    {
      title: "Funções de várias variáveis",
      symbol: "f(x,y)",
      lessons: [
        part({
          slug: "introducao-as-funcoes-de-varias-variaveis",
          title: "Introdução às Funções de Várias Variáveis",
          summary: "O que é uma função de várias variáveis e o seu domínio.",
          goals: ["entender uma função de várias variáveis", "achar o domínio"],
          sections: [
            { from: parciais, id: "funcoes", title: "Funções de várias variáveis", blocks: [0, 3] },
          ],
          exercises: [{ from: parciais, at: ["0.1"] }],
          moreTopics: parciais.moreTopics,
        }),
        part({
          slug: "funcoes-de-duas-variaveis",
          title: "Funções de Duas Variáveis",
          summary: "Gráficos e curvas de nível.",
          goals: ["desenhar e interpretar curvas de nível"],
          sections: [
            { from: parciais, id: "funcoes", title: "Curvas de nível", blocks: [1, 2] },
          ],
          exercises: [{ from: parciais, at: ["0.3"] }],
          moreTopics: parciais.moreTopics,
        }),
        part({
          slug: "limite-de-funcoes-de-varias-variaveis",
          title: "Limite de Funções de Várias Variáveis",
          summary: "Limites no plano e o teste dos dois caminhos.",
          goals: [
            "calcular limites de funções de duas variáveis",
            "mostrar que um limite não existe por dois caminhos",
          ],
          sections: [{ from: parciais, id: "limites" }],
          exercises: [{ from: parciais, at: ["1.0", "2.0", "3.2"] }],
          moreTopics: parciais.moreTopics,
        }),
        part({
          slug: "derivadas-parciais-e-vetor-gradiente",
          title: "Derivadas Parciais e Vetor Gradiente",
          summary: "Derivadas parciais, derivadas de ordem maior e o gradiente.",
          goals: [
            "calcular derivadas parciais",
            "usar o teorema de Clairaut",
            "montar o vetor gradiente",
          ],
          sections: [
            { from: parciais, id: "parciais" },
            { from: gradiente, id: "gradiente", title: "Vetor gradiente", blocks: [0] },
          ],
          exercises: [
            { from: parciais, at: ["0.0", "0.2", "1.1", "2.2", "3.0"] },
            { from: gradiente, at: ["0.0"] },
          ],
          moreTopics: parciais.moreTopics,
        }),
        part({
          slug: "regra-da-cadeia",
          title: "Regra da Cadeia",
          summary: "Regra da cadeia em várias variáveis e derivação implícita.",
          goals: [
            "aplicar a regra da cadeia em várias variáveis",
            "derivar implicitamente",
          ],
          sections: [{ from: parciais, id: "cadeia" }],
          exercises: [{ from: parciais, at: ["1.2", "2.1", "3.1"] }],
          moreTopics: parciais.moreTopics,
        }),
        part({
          slug: "plano-tangente",
          title: "Plano Tangente",
          summary: "O plano tangente a uma superfície e a aproximação linear.",
          goals: ["achar o plano tangente", "estimar valores pela aproximação linear"],
          sections: [{ from: gradiente, id: "plano-tangente" }],
          exercises: [{ from: gradiente, at: ["0.2", "1.2"] }],
          moreTopics: gradiente.moreTopics,
        }),
        part({
          slug: "derivadas-direcionais",
          title: "Derivadas Direcionais",
          summary: "A taxa de variação em qualquer direção e a direção de maior crescimento.",
          goals: [
            "calcular a derivada direcional",
            "achar a direção de maior crescimento",
          ],
          sections: [
            {
              from: gradiente,
              id: "gradiente",
              title: "Derivada direcional",
              blocks: [1, 2],
            },
          ],
          exercises: [{ from: gradiente, at: ["0.1", "1.0"] }],
          moreTopics: gradiente.moreTopics,
        }),
        part({
          slug: "pontos-criticos-de-funcoes-de-varias-variaveis",
          title: "Pontos Críticos de Funções de Várias Variáveis",
          summary: "Achar pontos críticos e classificá-los pelo teste da segunda derivada.",
          goals: ["achar pontos críticos", "classificá-los pelo teste da segunda derivada"],
          sections: [{ from: gradiente, id: "maximos-e-minimos" }],
          exercises: [{ from: gradiente, at: ["0.3", "1.1", "2.0", "2.2", "3.2"] }],
          moreTopics: gradiente.moreTopics,
        }),
        part({
          slug: "multiplicadores-de-lagrange",
          title: "Multiplicadores de Lagrange",
          summary: "Otimizar com uma restrição.",
          goals: ["montar e resolver o sistema de Lagrange"],
          sections: [{ from: gradiente, id: "lagrange" }],
          exercises: [{ from: gradiente, at: ["2.1", "3.0", "3.1"] }],
          moreTopics: gradiente.moreTopics,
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
  ];
}
