import type { Module } from "../index";
import type { Lesson } from "../types";

/**
 * Física do Movimento e Eletricidade e Aplicações da PUCPR, na divisão de
 * aulas da PUCPR, montadas só com aulas que já existem (UERJ, UFRJ e UFRRJ).
 */
type FindLesson = (courseSlug: string, lessonSlug: string) => Lesson;

const f = (find: FindLesson, course: string) => (slug: string) => find(course, slug);

export function fisicaDoMovimentoPucprModules(find: FindLesson): Module[] {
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
      ].map(f1),
    },
    {
      title: "Leis de Newton",
      symbol: "F",
      lessons: ["leis-de-newton", "forcas-peso-normal-e-tracao", "atrito", "forcas-elastica-centripeta-e-de-arraste"].map(f1),
    },
    {
      title: "Sistemas de Partículas",
      symbol: "p",
      lessons: ["momento-linear-e-impulso", "conservacao-do-momento-linear", "colisoes", "centro-de-massa"].map(f1),
    },
    {
      title: "Energia",
      symbol: "K",
      lessons: ["energia-cinetica-e-potencial", "conservacao-de-energia", "trabalho", "forcas-conservativas-e-nao-conservativas"].map(f1),
    },
    { title: "Cinemática Angular", symbol: "ω", lessons: ["movimento-circular-uniforme", "movimento-circular-acelerado"].map(f1) },
    { title: "Dinâmica de Rotação", symbol: "I", lessons: ["momento-de-inercia", "torque", "momento-angular"].map(f1) },
    {
      title: "MHS e MHA",
      symbol: "k",
      lessons: ["introducao-ao-mhs", "oscilador-massa-mola", "energia-no-mhs"].map((slug) => find("ufrj-fisica-2", slug)),
    },
  ];
}

export function eletricidadePucprModules(find: FindLesson): Module[] {
  const f3 = f(find, "ufrrj-fisica-3");
  return [
    {
      title: "Eletricidade",
      symbol: "E",
      lessons: ["cargas-eletricas", "campo-eletrico-e-cargas-pontuais", "campo-eletrico-e-corpos-extensos", "lei-de-gauss", "potencial-eletrico"].map(f3),
    },
    {
      title: "Circuitos Elétricos",
      symbol: "i",
      lessons: ["corrente-eletrica", "resistencia-e-lei-de-ohm", "potencia-e-forca-eletromotriz", "circuitos-i"].map(f3),
    },
    {
      title: "Magnetismo",
      symbol: "B",
      lessons: ["campo-e-forca-magnetica", "lei-de-biot-savart", "lei-de-ampere", "lei-de-faraday-e-lei-de-lenz", "inducao", "circuitos-ca"].map(f3),
    },
  ];
}

// ---------------------------------------------------------------- Cálculo

export function modelagemPucprModules(find: FindLesson): Module[] {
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
        "integrais-e-problema-do-valor-inicial",
      ].map(f(find, "uerj-calculo-1")),
    },
    {
      title: "Aplicação de Integrais",
      symbol: "∫dV",
      lessons: [
        ...["calculo-de-areas", "calculo-de-volumes"].map(f(find, "uerj-calculo-2")),
        find("puc-rio-calculo-b-mat1158", "aplicacoes-da-integral"),
      ],
    },
  ];
}

export function modelagemAvancadaPucprModules(find: FindLesson): Module[] {
  const c3 = f(find, "uerj-calculo-3");
  const edo = f(find, "uerj-equacoes-diferenciais");
  return [
    { title: "Curvas e Superfícies", symbol: "r(t)", lessons: ["conicas", "superficies-planos-cilindros-e-quadricas"].map(c3) },
    {
      title: "Funções de Várias Variáveis",
      symbol: "(x,y)",
      lessons: [
        "introducao-as-funcoes-de-varias-variaveis",
        "funcoes-de-duas-variaveis",
        "funcoes-de-tres-variaveis",
        "limite-de-funcoes-de-varias-variaveis",
        "continuidade-de-funcoes-de-varias-variaveis",
        "derivadas-parciais-e-vetor-gradiente",
        "diferenciabilidade",
        "regra-da-cadeia",
        "plano-tangente",
        "reta-tangente-varias-variaveis",
        "reta-normal",
        "derivadas-direcionais",
        "maximo-e-minimo-globais-de-funcoes-de-varias-variaveis",
        "multiplicadores-de-lagrange",
      ].map(f(find, "uerj-calculo-2")),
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
    { title: "Integrais Triplas", symbol: "∭", lessons: ["introducao-as-integrais-triplas", "metodos-de-resolucao-de-integrais-triplas"].map(c3) },
    {
      title: "EDO de 1ª Ordem",
      symbol: "y'",
      lessons: ["introducao-as-edos-de-1a-ordem", "edos-de-1a-ordem-classicas", "modelagens-de-edo-de-1a-ordem", "outras-edos-de-1a-ordem"].map(edo),
    },
    {
      title: "EDO de 2ª Ordem",
      symbol: "y''",
      lessons: ["edo-de-2a-ordem-homogenea", "edo-de-2a-ordem-nao-homogenea", "edo-de-ordem-superior", "aplicacao-de-edo-de-segunda-ordem"].map(edo),
    },
    {
      title: "Transformada de Laplace",
      symbol: "ℒ",
      lessons: ["calculo-de-transformadas-de-funcoes-1", "transformadas-inversas", "transformadas-topicos-adicionais", "edo-com-transformada-de-laplace"].map(edo),
    },
  ];
}
