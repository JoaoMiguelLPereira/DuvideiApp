/**
 * Aulas escritas para o site. Conteúdo original: não copie explicações,
 * enunciados nem resoluções de livros ou de outros sites. Fórmulas em LaTeX
 * entre $...$ (na linha) ou $$...$$ (bloco).
 */

export type PlotCurve = {
  f: (x: number) => number;
  label: string;
  /** cor fixa da paleta de séries */
  color: 1 | 2 | 3;
  dashed?: boolean;
};

export type Plot = {
  /** descrição para quem não vê o desenho */
  alt: string;
  caption: string;
  x: [number, number];
  y: [number, number];
  curves: PlotCurve[];
  points?: { x: number; y: number; label?: string; open?: boolean }[];
  /** região pintada entre duas funções */
  area?: {
    top: (x: number) => number;
    bottom: (x: number) => number;
    from: number;
    to: number;
  };
  /** retângulos de Riemann, com a altura no ponto do meio */
  rectangles?: { f: (x: number) => number; from: number; to: number; count: number };
  /** assíntotas */
  guides?: { x?: number; y?: number }[];
  /** curvas que não são y = f(x): o ponto (x, y) para cada t do intervalo */
  paths?: { at: (t: number) => [number, number]; t: [number, number]; color: 1 | 2 | 3 }[];
  /** sem a legenda das curvas (gráficos pequenos, como alternativas de prova) */
  hideLegend?: boolean;
};

export type Block =
  | { type: "text"; text: string }
  | { type: "list"; items: string[] }
  | { type: "formula"; title: string; text: string }
  | { type: "warning"; text: string }
  | { type: "intuition"; title?: string; text: string }
  | { type: "recipe"; title: string; steps: string[] }
  | {
      type: "compare";
      title: string;
      left: { label: string; tone?: "good" | "bad" | "neutral"; items: string[] };
      right: { label: string; tone?: "good" | "bad" | "neutral"; items: string[] };
    }
  | {
      type: "checkpoint";
      question: string;
      options: { label: string; correct?: boolean; feedback: string }[];
    }
  | {
      type: "example";
      title?: string;
      statement: string;
      /** Se true, mostra o passo a passo aberto (exemplo guiado da teoria). */
      open?: boolean;
      understand?: string;
      steps: string[];
      answer: string;
      pitfalls?: string[];
      takeaway?: string;
    }
  | { type: "plot"; plot: Plot };

export type LessonSection = { id: string; title: string; blocks: Block[] };

export type LessonExercise = {
  statement: string;
  hint: string;
  steps: string[];
  answer: string;
  /** "Entendendo a questão": o que se pede e o que é preciso saber antes */
  understand?: string;
  /** "Onde a galera erra": as armadilhas */
  pitfalls?: string[];
  /** "Leve para a prova": a receita que serve para exercícios parecidos */
  takeaway?: string;
};

/** Do mais simples ao mais difícil. */
export const LEVELS = [
  { title: "Aquecimento", summary: "Uma ideia por vez, direto da aula." },
  { title: "Fixação", summary: "Combina as regras, como em uma lista." },
  { title: "Nível de prova", summary: "É preciso escolher o caminho." },
  { title: "Desafio", summary: "Os mais difíceis: pedem mais de uma ideia." },
] as const;

export type Lesson = {
  slug: string;
  title: string;
  summary: string;
  /**
   * Aula gravada no YouTube (premium): qualquer link do vídeo ou só o ID,
   * ex.: "https://youtu.be/ID". De preferência um vídeo não listado. O vídeo
   * que um admin põe pelo site (painel admin ou página da aula) passa na frente.
   */
  video?: string;
  /** o que a pessoa sabe fazer no fim */
  goals: string[];
  sections: LessonSection[];
  /** um grupo para cada item de LEVELS, na mesma ordem */
  exercises: [
    LessonExercise[],
    LessonExercise[],
    LessonExercise[],
    LessonExercise[],
  ];
  /** temas com mais questões na biblioteca */
  moreTopics: string[];
};
