import type { Module } from "../index";
import type { Lesson } from "../types";

/**
 * Matérias de cálculo do CEFET/RJ, na divisão de aulas do CEFET/RJ, montadas
 * só com aulas que já existem (UERJ, UFRRJ, UFF e UFRJ).
 */
type FindLesson = (courseSlug: string, lessonSlug: string) => Lesson;

export function calculoUmaVariavelModules(find: FindLesson): Module[] {
  const c1 = (slug: string) => find("uerj-calculo-1", slug);
  return [
    {
      title: "Pré-Cálculo",
      symbol: "f(x)",
      lessons: [
        find("ufrrj-calculo-1", "logica"),
        c1("conjuntos"),
        c1("polinomios"),
        c1("equacoes"),
        c1("funcoes"),
      ],
    },
    {
      title: "Limites",
      symbol: "∞",
      lessons: [
        c1("introducao-aos-limites"),
        c1("como-sair-de-indeterminacoes"),
        c1("limites-fundamentais"),
        c1("continuidade"),
        c1("assintotas"),
      ],
    },
    {
      title: "Derivadas",
      symbol: "x'",
      lessons: [
        c1("introducao-as-derivadas"),
        c1("derivadas-de-funcoes"),
        c1("tecnicas-de-derivacao"),
        c1("derivadas-laterais-e-diferenciabilidade"),
      ],
    },
    {
      title: "Aplicação de Derivadas",
      symbol: "dx",
      lessons: [
        c1("regra-de-lhopital"),
        c1("crescimento-e-decrescimento"),
        c1("esboco-de-grafico"),
        c1("otimizacao"),
        c1("teorema-do-valor-medio"),
      ],
    },
    {
      title: "Integrais",
      symbol: "∫",
      lessons: [
        c1("introducao-a-integral"),
        c1("teorema-fundamental-do-calculo"),
        c1("metodos-de-integracao-parte-1"),
        c1("tecnicas-de-integracao"),
        c1("integrais-improprias"),
        c1("soma-de-riemann"),
      ],
    },
    {
      title: "Aplicação de Integrais",
      symbol: "∫dV",
      lessons: [
        find("uerj-calculo-2", "calculo-de-areas"),
        find("uerj-calculo-2", "calculo-de-volumes"),
        find("uerj-calculo-2", "comprimento-de-arco"),
      ],
    },
  ];
}

export function calculoVariasVariaveisModules(find: FindLesson): Module[] {
  const c2 = (slug: string) => find("uerj-calculo-2", slug);
  const c3 = (slug: string) => find("uerj-calculo-3", slug);
  return [
    {
      title: "Curvas e Superfícies",
      symbol: "r(t)",
      lessons: [
        c3("conicas"),
        c3("superficies-planos-cilindros-e-quadricas"),
        c3("introducao-as-curvas"),
        c3("parametrizacao-de-curvas"),
        c3("aplicacoes-de-parametrizacao-de-curvas"),
        c3("derivada-de-vetores-e-aplicacoes"),
        c3("integral-de-vetores-e-aplicacoes"),
        c3("retas-e-planos-relativos-as-curvas"),
      ],
    },
    {
      title: "Funções de Várias Variáveis",
      symbol: "(x,y)",
      lessons: [
        c2("introducao-as-funcoes-de-varias-variaveis"),
        c2("funcoes-de-duas-variaveis"),
        c2("funcoes-de-tres-variaveis"),
        c2("limite-de-funcoes-de-varias-variaveis"),
        c2("limites-tecnicas-de-resolucao"),
        c2("continuidade-de-funcoes-de-varias-variaveis"),
        c2("derivadas-parciais-e-vetor-gradiente"),
        c2("diferenciabilidade"),
        c2("regra-da-cadeia"),
        c2("plano-tangente"),
        c2("reta-tangente-varias-variaveis"),
        c2("reta-normal"),
        c2("derivadas-direcionais"),
        c2("pontos-criticos-de-funcoes-de-varias-variaveis"),
        c2("maximo-e-minimo-globais-de-funcoes-de-varias-variaveis"),
        c2("multiplicadores-de-lagrange"),
      ],
    },
    {
      title: "Integrais Duplas",
      symbol: "∬",
      lessons: [
        c3("introducao-as-integrais-duplas"),
        c3("metodos-de-resolucao-de-integrais-duplas-parte-1"),
        c3("metodos-de-resolucao-de-integrais-duplas-parte-2"),
        c3("aplicacoes-de-integrais-duplas"),
      ],
    },
    {
      title: "Integrais Triplas",
      symbol: "∭",
      lessons: [
        c3("introducao-as-integrais-triplas"),
        c3("metodos-de-resolucao-de-integrais-triplas"),
      ],
    },
  ];
}

export function calculoVetorialModules(find: FindLesson): Module[] {
  const c3 = (slug: string) => find("uerj-calculo-3", slug);
  return [
    {
      title: "Integrais de Linha",
      symbol: "∮",
      lessons: [
        c3("parametrizacao-de-curvas"),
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
        c3("aplicacao-de-integrais-de-superficie"),
      ],
    },
  ];
}

export function edoModules(find: FindLesson): Module[] {
  const edo = (slug: string) => find("uerj-equacoes-diferenciais", slug);
  return [
    {
      title: "EDO de 1ª Ordem",
      symbol: "y'",
      lessons: [
        edo("introducao-as-edos-de-1a-ordem"),
        edo("edos-de-1a-ordem-classicas"),
        edo("modelagens-de-edo-de-1a-ordem"),
        edo("outras-edos-de-1a-ordem"),
      ],
    },
    {
      title: "EDO de 2ª Ordem",
      symbol: "y''",
      lessons: [
        edo("edo-de-2a-ordem-homogenea"),
        edo("edo-de-2a-ordem-nao-homogenea"),
        edo("edo-de-2a-ordem-conceitos-adicionais"),
        edo("edo-de-ordem-superior"),
        edo("aplicacao-de-edo-de-segunda-ordem"),
      ],
    },
    {
      title: "Transformada de Laplace",
      symbol: "ℒ",
      lessons: [
        edo("calculo-de-transformadas-de-funcoes-1"),
        edo("calculo-de-transformadas-de-funcoes-2"),
        edo("transformadas-inversas"),
        edo("transformadas-topicos-adicionais"),
        edo("edo-com-transformada-de-laplace"),
      ],
    },
    {
      title: "Sistema de EDO",
      symbol: "x'",
      lessons: [
        edo("introducao-aos-sistemas-de-edos"),
        edo("pontos-criticos-e-retrato-de-fase"),
      ],
    },
  ];
}

export function edpESeriesModules(find: FindLesson): Module[] {
  const c4 = (slug: string) => find("ufrj-calculo-4", slug);
  return [
    {
      title: "Sequências e Séries",
      symbol: "aₙ",
      lessons: [
        c4("introducao-as-series"),
        c4("criterios-para-convergencia-de-series-parte-1"),
        c4("criterios-para-convergencia-de-series-parte-2"),
      ],
    },
    {
      title: "Série de Potência",
      symbol: "Σ",
      lessons: [
        c4("series-de-potencia"),
        c4("serie-de-taylor-e-de-maclaurin"),
        c4("solucoes-de-edos-por-series"),
      ],
    },
    {
      title: "Série de Fourier e EDP",
      symbol: "uₓₓ",
      lessons: [
        c4("serie-de-fourier"),
        c4("edp-equacoes-do-calor"),
        c4("edp-equacao-da-onda"),
        c4("edp-equacao-de-laplace"),
        c4("edp-equacoes-quaisquer"),
      ],
    },
  ];
}

export function mecanicaBasicaModules(find: FindLesson): Module[] {
  const f1 = (slug: string) => find("uerj-fisica-1", slug);
  const grav = (slug: string) => find("ufrrj-fisica-2", slug);
  return [
    {
      title: "Grandezas Físicas",
      symbol: "m",
      lessons: [f1("dimensoes-e-unidades"), f1("algarismos-significativos")],
    },
    {
      title: "Cinemática Retilínea",
      symbol: "g",
      lessons: [
        f1("velocidade-e-aceleracao"),
        f1("movimento-retilineo-uniformemente-variado"),
        f1("movimento-em-duas-ou-tres-dimensoes"),
        f1("lancamento-horizontal-e-obliquo"),
        find("ufrrj-fisica-1", "movimento-relativo"),
      ],
    },
    {
      title: "Cinemática Angular",
      symbol: "ω",
      lessons: [f1("movimento-circular-uniforme"), f1("movimento-circular-acelerado")],
    },
    {
      title: "Leis de Newton",
      symbol: "F⃗",
      lessons: [
        f1("leis-de-newton"),
        f1("forcas-peso-normal-e-tracao"),
        f1("atrito"),
        f1("forcas-elastica-centripeta-e-de-arraste"),
      ],
    },
    {
      title: "Energia",
      symbol: "K",
      lessons: [
        f1("energia-cinetica-e-potencial"),
        f1("conservacao-de-energia"),
        f1("trabalho"),
        f1("forcas-conservativas-e-nao-conservativas"),
      ],
    },
    {
      title: "Sistemas de Partículas",
      symbol: "p⃗",
      lessons: [
        f1("momento-linear-e-impulso"),
        f1("conservacao-do-momento-linear"),
        f1("colisoes"),
        f1("centro-de-massa"),
      ],
    },
    {
      title: "Dinâmica de Rotação",
      symbol: "I",
      lessons: [f1("momento-de-inercia"), f1("torque"), f1("momento-angular")],
    },
    {
      title: "Gravitação",
      symbol: "G",
      lessons: [
        grav("forca-e-campo-gravitacional"),
        grav("energia-em-orbitas-circulares"),
        grav("leis-de-kepler"),
      ],
    },
    {
      title: "MHS e MHA",
      symbol: "x(t)",
      lessons: [
        grav("introducao-ao-mhs"),
        grav("oscilador-massa-mola"),
        grav("energia-no-mhs"),
        grav("mha-e-oscilacoes-forcadas"),
      ],
    },
  ];
}

export function fisicaTermicaModules(find: FindLesson): Module[] {
  const f2 = (slug: string) => find("ufrrj-fisica-2", slug);
  return [
    {
      title: "Fluidos",
      symbol: "ρ",
      lessons: [
        f2("introducao-aos-fluidos"),
        f2("pressao-hidrostatica-e-empuxo"),
        f2("hidrodinamica"),
      ],
    },
    {
      title: "Termodinâmica",
      symbol: "T",
      lessons: [
        f2("escalas-de-temperatura-e-dilatacao-termica"),
        f2("transferencia-de-calor"),
        f2("gases-ideais"),
        f2("primeira-lei-da-termodinamica"),
        f2("maquinas-termicas"),
        f2("segunda-lei-da-termodinamica"),
      ],
    },
  ];
}

export function eletricidadeBasicaModules(find: FindLesson): Module[] {
  const f3 = (slug: string) => find("uerj-fisica-3", slug);
  return [
    {
      title: "Eletricidade",
      symbol: "E⃗",
      lessons: [
        f3("cargas-eletricas"),
        f3("campo-eletrico-e-cargas-pontuais"),
        f3("campo-eletrico-e-corpos-extensos"),
        f3("lei-de-gauss"),
        f3("potencial-eletrico"),
        f3("capacitores"),
      ],
    },
    {
      title: "Magnetismo",
      symbol: "B⃗",
      lessons: [
        f3("campo-e-forca-magnetica"),
        f3("lei-de-biot-savart"),
        f3("lei-de-ampere"),
        f3("lei-de-faraday-e-lei-de-lenz"),
        f3("inducao"),
        f3("circuitos-com-indutores"),
        f3("circuitos-ca"),
      ],
    },
  ];
}
