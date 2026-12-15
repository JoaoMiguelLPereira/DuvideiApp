import type { Module } from "../index";
import type { Lesson } from "../types";

import { aplicacaoDeIntegraisTriplas } from "./calculo-2-varias-variaveis-c";
import {
  aplicacoesDeParametrizacao,
  derivadaDeVetores,
  integralDeVetores,
  introducaoAsCurvas,
  retasEPlanosDasCurvas,
} from "./calculo-3-curvas";
import {
  aplicacaoDeIntegraisDeSuperficie,
  derivadasDeFuncoesVetoriais,
  introducaoAsFuncoesVetoriais,
  teoremaDaFuncaoImplicita,
  teoremaDaFuncaoInversa,
} from "./calculo-3-funcoes-vetoriais";

/**
 * Cálculo III da UERJ, na divisão de aulas da UERJ (30 aulas em 7 blocos).
 * Cônicas, superfícies e integrais duplas e triplas vêm das aulas da UFF;
 * parametrização, integrais de linha e de superfície, da UFRJ. As 10 aulas
 * que não existiam foram escritas para a UERJ (arquivos calculo-3-*.ts).
 *
 * "Parametrização de Curvas" aparece duas vezes na UERJ (aulas 4 e 20): a
 * segunda ganha outro slug, porque o endereço da aula precisa ser único.
 */
export function calculo3UerjModules(lessons: {
  /** aula de um curso da UFF */
  uff: (courseSlug: string, lessonSlug: string) => Lesson;
  /** aulas da UFRJ já com as explicações dos exercícios */
  ufrj: (courseSlug: string, lessonSlug: string) => Lesson;
}): Module[] {
  const uff2b = (slug: string) => lessons.uff("uff-calculo-2b", slug);
  const uff3a = (slug: string) => lessons.uff("uff-calculo-3a", slug);
  const c3 = (slug: string) => lessons.ufrj("ufrj-calculo-3", slug);

  return [
    {
      title: "Curvas e Superfícies",
      symbol: "r(t)",
      lessons: [
        uff2b("conicas"),
        uff2b("superficies-planos-cilindros-e-quadricas"),
        introducaoAsCurvas,
        c3("parametrizacao-de-curvas"),
        aplicacoesDeParametrizacao,
        derivadaDeVetores,
        integralDeVetores,
        retasEPlanosDasCurvas,
      ],
    },
    {
      title: "Funções Vetoriais",
      symbol: "F⃗",
      lessons: [
        introducaoAsFuncoesVetoriais,
        derivadasDeFuncoesVetoriais,
        teoremaDaFuncaoInversa,
        teoremaDaFuncaoImplicita,
      ],
    },
    {
      title: "Integrais Duplas",
      symbol: "∬",
      lessons: [
        uff3a("introducao-as-integrais-duplas"),
        uff3a("metodos-de-resolucao-de-integrais-duplas-parte-1"),
        uff3a("metodos-de-resolucao-de-integrais-duplas-parte-2"),
        uff3a("aplicacoes-de-integrais-duplas"),
      ],
    },
    {
      title: "Integrais Triplas",
      symbol: "∭",
      lessons: [
        uff3a("introducao-as-integrais-triplas"),
        uff3a("metodos-de-resolucao-de-integrais-triplas"),
        aplicacaoDeIntegraisTriplas,
      ],
    },
    {
      title: "Integrais de Linha",
      symbol: "∮",
      lessons: [
        {
          ...c3("parametrizacao-de-curvas"),
          slug: "parametrizacao-de-curvas-para-integrais-de-linha",
        },
        c3("integral-de-linha-caso-escalar"),
        c3("integral-de-linha-caso-vetorial"),
        c3("teorema-de-green"),
        c3("campo-conservativo"),
        c3("aplicacao-da-integral-de-linha"),
      ],
    },
    {
      title: "Integrais de Superfície",
      symbol: "∯",
      lessons: [
        c3("parametrizacao-de-superficies"),
        c3("integral-de-superficie-metodo-direto"),
        c3("teorema-de-stokes"),
        c3("teorema-de-gauss"),
        aplicacaoDeIntegraisDeSuperficie,
      ],
    },
  ];
}
