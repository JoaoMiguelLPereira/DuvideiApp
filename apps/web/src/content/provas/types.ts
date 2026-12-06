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
  /**
   * "Entendendo a questão": o que ela pede em palavras simples e o que é
   * preciso saber antes. Aparece antes do passo a passo.
   */
  understand?: string;
  /** a ideia-chave numa frase: aparece sozinha no botão "Me dá uma dica" */
  hint?: string;
  steps: string[];
  answer: string;
  /** "Onde a galera erra": as armadilhas da questão */
  pitfalls?: string[];
  /** "Leve para a prova": a receita que serve para questões parecidas */
  takeaway?: string;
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

/** Os campos didáticos de uma questão, escritos à parte do arquivo da prova. */
export type QuestionNotes = Pick<ExamQuestion, "understand" | "hint" | "pitfalls" | "takeaway">;

/** Notas por prova (slug) e por questão (label). */
export type ExamNotes = Record<string, Record<string, QuestionNotes>>;
