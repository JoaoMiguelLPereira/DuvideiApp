import type { Plot } from "@/content/aulas/types";

/**
 * Provas antigas de faculdades. Diferente das aulas, os enunciados NÃO são
 * nossos: vêm das provas que a própria faculdade publica, sempre com a fonte.
 * As resoluções são escritas por nós, do zero (não copie gabaritos).
 * Fórmulas em LaTeX entre $...$ (na linha) ou $$...$$ (bloco).
 */
export type ExamQuestion = {
  /** quando a numeração da prova não é 1, 2, 3...: "Questão 1, item II" */
  label?: string;
  /** pontuação como na prova, ex.: "1,2 ponto" */
  points?: string;
  statement: string;
  /** figura que faz parte do enunciado: aparece logo abaixo do texto */
  statementPlot?: Plot;
  /** alternativas, na ordem da prova: viram (A), (B)... */
  options?: string[];
  /** quando a prova traz um gráfico ou o enunciado pede um esboço */
  plot?: Plot;
  /** gráfico que faz parte da resposta: só aparece dentro da resolução */
  solutionPlot?: Plot;
  /** gráficos numerados (I, II, III...) que as alternativas citam */
  figures?: { label: string; plot: Plot }[];
  steps: string[];
  answer: string;
};

export type Exam = {
  slug: string;
  /** "P1", "P2", "P3"... */
  title: string;
  /** "2023.2" */
  semester: string;
  /** "Prova A, 15/06/2023" */
  details: string;
  /** PDF oficial publicado pela faculdade, quando houver */
  source?: string;
  questions: ExamQuestion[];
};
