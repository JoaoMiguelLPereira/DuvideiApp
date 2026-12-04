import type { Module } from "../index";
import type { Lesson } from "../types";

import { part } from "./partes";

/**
 * Cálculo IIA da UFF, na divisão de aulas da UFF, montado só com o conteúdo
 * que já existe. Ficam de fora até serem escritas: Soma de Riemann (sem
 * exercícios próprios), Modelagens de EDO de 1ª Ordem, Outras EDO's de 1ª
 * Ordem e Aplicação de EDO's de 1ª Ordem.
 */
export function calculo2aModules(lessons: {
  /** aulas da UFRJ já com as explicações dos exercícios */
  ufrj: (courseSlug: string, lessonSlug: string) => Lesson;
  /** aulas do Cálculo IA da UFF, para as que se repetem */
  uff1a: (lessonSlug: string) => Lesson;
  integrais: Lesson;
}): Module[] {
  const c1 = (slug: string) => lessons.ufrj("ufrj-calculo-1", slug);
  const edo1 = lessons.ufrj("ufrj-calculo-2", "equacoes-diferenciais");
  const homogenea = lessons.ufrj(
    "ufrj-calculo-4",
    "edo-de-segunda-ordem-homogenea",
  );
  const aplicacao = lessons.ufrj(
    "ufrj-calculo-4",
    "aplicacao-de-edo-de-segunda-ordem",
  );
  const { integrais } = lessons;

  return [
    {
      title: "Derivadas",
      symbol: "x′",
      lessons: [
        lessons.uff1a("introducao-as-derivadas"),
        lessons.uff1a("derivadas-de-funcoes"),
      ],
    },
    {
      title: "Integrais",
      symbol: "∫",
      lessons: [
        lessons.uff1a("introducao-a-integral"),
        c1("teorema-fundamental-do-calculo"),
        c1("metodos-de-integracao-parte-1"),
        c1("tecnicas-de-integracao"),
        { ...c1("integrais-improprias"), title: "Integrais Impróprias" },
        part({
          slug: "integrais-e-problema-do-valor-inicial",
          title: "Integrais e Problema do Valor Inicial",
          summary:
            "Primitivas e como uma condição inicial escolhe a constante.",
          goals: [
            "achar primitivas pela tabela",
            "usar uma condição inicial para achar a constante",
          ],
          sections: [{ from: integrais, id: "primitivas" }],
          exercises: [
            { from: integrais, at: ["0.0", "0.2"] },
            { from: edo1, at: ["0.1"] },
          ],
          moreTopics: integrais.moreTopics,
        }),
      ],
    },
    {
      title: "Aplicação de integrais",
      symbol: "∬",
      lessons: [
        part({
          slug: "calculo-de-areas",
          title: "Cálculo de Áreas",
          summary: "A área entre duas curvas com a integral.",
          goals: ["montar e calcular a área entre duas curvas"],
          sections: [
            {
              from: integrais,
              id: "areas-e-volumes",
              title: "Área entre curvas",
              blocks: [0, 1, 2],
            },
          ],
          exercises: [{ from: integrais, at: ["1.2"] }],
          moreTopics: integrais.moreTopics,
        }),
        { ...c1("calculo-de-volumes"), title: "Cálculo de Volumes" },
        { ...c1("comprimento-de-arco"), title: "Comprimento de Arco" },
      ],
    },
    {
      title: "EDO de 1ª Ordem",
      symbol: "y′",
      lessons: [
        part({
          slug: "introducao-as-edos-de-1a-ordem",
          title: "Introdução às EDO's de 1ª Ordem",
          summary:
            "O que é uma equação diferencial, solução geral e condição inicial.",
          goals: [
            "reconhecer uma equação diferencial e sua ordem",
            "verificar se uma função é solução",
          ],
          sections: [{ from: edo1, id: "o-que-e" }],
          exercises: [{ from: edo1, at: ["0.2"] }],
          moreTopics: edo1.moreTopics,
        }),
        part({
          slug: "edos-de-1a-ordem-classicas",
          title: "EDO's de 1ª Ordem Clássicas",
          summary: "Separáveis e lineares de 1ª ordem com fator integrante.",
          goals: [
            "resolver equações separáveis",
            "resolver lineares de 1ª ordem com fator integrante",
          ],
          sections: [
            { from: edo1, id: "separaveis" },
            { from: edo1, id: "lineares" },
          ],
          exercises: [
            { from: edo1, at: ["0.0", "1.0", "1.1", "2.0", "2.2", "3.2"] },
          ],
          moreTopics: edo1.moreTopics,
        }),
      ],
    },
    {
      title: "EDO de 2ª Ordem",
      symbol: "y″",
      lessons: [
        part({
          slug: "edo-de-2a-ordem-homogenea",
          title: "EDO de 2ª Ordem Homogênea",
          summary: "Equação característica e os três casos de raízes.",
          goals: [
            "resolver homogêneas com coeficientes constantes",
            "aplicar condições iniciais",
          ],
          sections: [
            { from: homogenea, id: "caracteristica" },
            {
              from: homogenea,
              id: "pvi",
              title: "Condições iniciais",
              blocks: [0],
            },
          ],
          exercises: [
            {
              from: homogenea,
              at: [
                "0.0",
                "0.1",
                "0.2",
                "0.3",
                "0.4",
                "1.0",
                "1.1",
                "1.2",
                "1.3",
                "2.1",
                "2.2",
                "3.0",
                "3.1",
                "3.2",
              ],
            },
            { from: edo1, at: ["0.3", "1.2", "2.1", "3.1"] },
          ],
          moreTopics: homogenea.moreTopics,
        }),
        part({
          slug: "edo-de-2a-ordem-nao-homogenea",
          title: "EDO de 2ª Ordem Não Homogênea",
          summary:
            "Solução particular por coeficientes a determinar e variação de parâmetros.",
          goals: [
            "achar a solução particular por coeficientes a determinar",
            "usar variação de parâmetros",
          ],
          sections: [{ from: aplicacao, id: "nao-homogenea" }],
          exercises: [
            {
              from: aplicacao,
              at: [
                "1.0",
                "1.1",
                "1.2",
                "2.0",
                "2.1",
                "2.2",
                "2.4",
                "3.0",
                "3.3",
                "3.4",
              ],
            },
            { from: edo1, at: ["3.0"] },
          ],
          moreTopics: aplicacao.moreTopics,
        }),
        part({
          slug: "edo-de-2a-ordem-conceitos-adicionais",
          title: "EDO de 2ª Ordem - Conceitos Adicionais",
          summary: "Wronskiano, independência linear e redução de ordem.",
          goals: [
            "usar o wronskiano para testar independência",
            "montar a EDO a partir das soluções",
          ],
          sections: [
            { from: homogenea, id: "pvi", title: "Wronskiano", blocks: [1] },
          ],
          exercises: [{ from: homogenea, at: ["1.4", "2.0", "3.3"] }],
          moreTopics: homogenea.moreTopics,
        }),
        part({
          slug: "edo-de-ordem-superior",
          title: "EDO de Ordem Superior",
          summary:
            "A equação característica para ordem 3, 4… e a equação de Euler.",
          goals: [
            "resolver homogêneas de ordem maior que 2",
            "reconhecer a equação de Euler",
          ],
          sections: [
            {
              from: homogenea,
              id: "pvi",
              title: "Ordem superior e Euler",
              blocks: [2],
            },
          ],
          exercises: [{ from: homogenea, at: ["2.3", "2.4", "3.4"] }],
          moreTopics: homogenea.moreTopics,
        }),
        part({
          slug: "aplicacao-de-edo-de-2a-ordem",
          title: "Aplicação de EDO de 2ª Ordem",
          summary: "Massa-mola, amortecimento, ressonância e circuitos RLC.",
          goals: [
            "modelar massa-mola e circuitos RLC",
            "classificar o amortecimento",
          ],
          sections: [{ from: aplicacao, id: "massa-mola" }],
          exercises: [
            {
              from: aplicacao,
              at: [
                "0.0",
                "0.1",
                "0.2",
                "0.3",
                "0.4",
                "1.3",
                "1.4",
                "2.3",
                "3.1",
                "3.2",
              ],
            },
          ],
          moreTopics: aplicacao.moreTopics,
        }),
      ],
    },
  ];
}
