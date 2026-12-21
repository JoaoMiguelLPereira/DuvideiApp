import type { Exam, ExamNotes, ExamQuestion } from "./types";

export type { Exam, ExamNotes, ExamQuestion };

/** Página oficial com todas as provas, para citar a fonte. */
export const EXAM_SOURCES: Record<string, { label: string; url: string }> = {
  "ufrj-calculo-1": {
    label: "Instituto de Matemática da UFRJ",
    url: "https://arquimedes.nce.ufrj.br/calculo1/pastpapers.php",
  },
};

/**
 * Posição da alternativa certa (0 = A), tirada da letra no começo da resposta:
 * "(A) III" ou "(d) ...". null quando a questão não tem alternativas ou a
 * resposta não começa com uma letra válida.
 */
export function correctOption(question: ExamQuestion): number | null {
  if (!question.options) return null;
  const letter = /^\s*\(([a-n])\)/i.exec(question.answer)?.[1];
  if (!letter) return null;
  const position = letter.toUpperCase().charCodeAt(0) - "A".charCodeAt(0);
  return position < question.options.length ? position : null;
}

/**
 * Junta as notas às questões. Uma nota com prova ou questão que não existe é
 * erro de digitação: em desenvolvimento isso para tudo, para não passar batido.
 */
export function applyExamNotes(
  courseSlug: string,
  exams: Exam[],
  notes: ExamNotes[] | undefined,
): Exam[] {
  if (!notes || notes.length === 0) return exams;
  const merged: ExamNotes = Object.assign({}, ...notes);
  if (process.env.NODE_ENV !== "production") {
    for (const [slug, questions] of Object.entries(merged)) {
      const exam = exams.find((item) => item.slug === slug);
      if (!exam) throw new Error(`Notas de ${courseSlug}: a prova "${slug}" não existe.`);
      for (const label of Object.keys(questions)) {
        if (!exam.questions.some((question) => question.label === label)) {
          throw new Error(`Notas de ${courseSlug}/${slug}: a questão "${label}" não existe.`);
        }
      }
    }
  }
  return exams.map((exam) => {
    const examNotes = merged[exam.slug];
    if (!examNotes) return exam;
    return {
      ...exam,
      questions: exam.questions.map((question) => {
        const note = question.label ? examNotes[question.label] : undefined;
        return note ? { ...question, ...note } : question;
      }),
    };
  });
}
