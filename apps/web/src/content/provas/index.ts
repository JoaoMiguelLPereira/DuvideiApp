import type { Exam } from "./types";
import { ufrjCalculo1Exams } from "./ufrj-calculo-1";

export type { Exam, ExamQuestion } from "./types";

/** Provas anteriores de cada curso (pelo slug do curso). */
const EXAMS: Record<string, Exam[]> = {
  "ufrj-calculo-1": ufrjCalculo1Exams,
};

/** Página oficial com todas as provas, para citar a fonte. */
export const EXAM_SOURCES: Record<string, { label: string; url: string }> = {
  "ufrj-calculo-1": {
    label: "Instituto de Matemática da UFRJ",
    url: "https://arquimedes.nce.ufrj.br/calculo1/pastpapers.php",
  },
};

export function examsOf(courseSlug: string): Exam[] {
  return EXAMS[courseSlug] ?? [];
}

export function findExam(courseSlug: string, examSlug: string): Exam | undefined {
  return examsOf(courseSlug).find((exam) => exam.slug === examSlug);
}
