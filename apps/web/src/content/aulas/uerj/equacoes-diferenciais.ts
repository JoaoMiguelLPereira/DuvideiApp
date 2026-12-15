import type { Module } from "../index";
import type { Lesson } from "../types";

import {
  aplicacaoDeEdosDePrimeiraOrdem,
  modelagensDeEdo,
  outrasEdosDePrimeiraOrdem,
} from "./edo-primeira-ordem";
import {
  equacaoDeDiferenca,
  introducaoAosSistemas,
  pontosCriticosERetratoDeFase,
  sistemaNaoHomogeneo,
} from "./edo-sistemas";

/**
 * Equações Diferenciais Ordinárias da UERJ, na divisão de aulas da UERJ
 * (20 aulas em 4 blocos). EDOs de 1ª e 2ª ordem vêm do Cálculo IIA da UFF;
 * sistema homogêneo e Laplace, de Equações Diferenciais da UFF; a aplicação
 * de 2ª ordem, do Cálculo 4 da UFRJ. As 7 aulas que não existiam foram
 * escritas para a UERJ (edo-*.ts).
 */
export function equacoesDiferenciaisUerjModules(lessons: {
  /** aula de um curso da UFF */
  uff: (courseSlug: string, lessonSlug: string) => Lesson;
  /** aulas da UFRJ já com as explicações dos exercícios */
  ufrj: (courseSlug: string, lessonSlug: string) => Lesson;
}): Module[] {
  const uff2a = (slug: string) => lessons.uff("uff-calculo-2a", slug);
  const ed = (slug: string) => lessons.uff("uff-equacoes-diferenciais", slug);

  return [
    {
      title: "EDO de 1ª Ordem",
      symbol: "y'",
      lessons: [
        uff2a("introducao-as-edos-de-1a-ordem"),
        uff2a("edos-de-1a-ordem-classicas"),
        modelagensDeEdo,
        outrasEdosDePrimeiraOrdem,
        aplicacaoDeEdosDePrimeiraOrdem,
      ],
    },
    {
      title: "EDO de 2ª Ordem",
      symbol: "y''",
      lessons: [
        uff2a("edo-de-2a-ordem-homogenea"),
        uff2a("edo-de-2a-ordem-nao-homogenea"),
        uff2a("edo-de-2a-ordem-conceitos-adicionais"),
        uff2a("edo-de-ordem-superior"),
        {
          ...lessons.ufrj("ufrj-calculo-4", "aplicacao-de-edo-de-segunda-ordem"),
          title: "Aplicação de EDO de 2ª Ordem",
        },
      ],
    },
    {
      title: "Sistema de EDO",
      symbol: "x'",
      lessons: [
        introducaoAosSistemas,
        ed("sistema-de-edo-homogeneo"),
        sistemaNaoHomogeneo,
        pontosCriticosERetratoDeFase,
        equacaoDeDiferenca,
      ],
    },
    {
      title: "Transformada de Laplace",
      symbol: "ℒ",
      lessons: [
        ed("calculo-de-transformadas-de-funcoes-1"),
        ed("calculo-de-transformadas-de-funcoes-2"),
        ed("transformadas-inversas"),
        ed("transformadas-topicos-adicionais"),
        ed("edo-com-transformada-de-laplace"),
      ],
    },
  ];
}
