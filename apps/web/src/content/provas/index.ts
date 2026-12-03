import type { Exam, ExamQuestion } from "./types";
import { ufrjCalculo1Exams } from "./ufrj-calculo-1";
import { c2_p1_2025_1, c2_p1_2025_2, c2_p1_2026_1 } from "./ufrj-calculo-2-p1";
import { c2_p1_2020_2, c2_p1_2022_1, c2_p1_2022_2 } from "./ufrj-calculo-2-p1-2020-2022";
import { c2_p1_2023_1, c2_p1_2023_2, c2_p1_2024_1, c2_p1_2024_2 } from "./ufrj-calculo-2-p1-2023-2024";
import { c2_p2_2024_2, c2_p2_2025_1, c2_p2_2025_2, c2_p2_2026_1 } from "./ufrj-calculo-2-p2";
import { c3_p1_2025_1, c3_p1_2025_2, c3_p1_2026_1, c3_p1_2026_2 } from "./ufrj-calculo-3-p1";
import { c3_p1_2023_1, c3_p1_2023_2, c3_p1_2024_1, c3_p1_2024_2 } from "./ufrj-calculo-3-p1-2023-2024";
import { c3_p1_2022_1, c3_p1_2022_2 } from "./ufrj-calculo-3-p1-2022";
import { c3_p2_2023_1, c3_p2_2024_1, c3_p2_2025_1, c3_p2_2025_2, c3_p2_2026_1 } from "./ufrj-calculo-3-p2";
import { preCalculo_p1_2026_1 } from "./ufrj-pre-calculo-p1-2026-1";
import { f3_p1_2023_1 } from "./ufrj-fisica-3-p1-2023-1";
import { f3_p1_2023_2_c } from "./ufrj-fisica-3-p1-2023-2";
import { f3_p1_2024_1 } from "./ufrj-fisica-3-p1-2024-1";
import { f3_p1_2024_2_a } from "./ufrj-fisica-3-p1-2024-2";
import { f3_p1_2025_1 } from "./ufrj-fisica-3-p1-2025-1";
import { f3_p1_2025_2 } from "./ufrj-fisica-3-p1-2025-2";
import { f3_p1_2026_1 } from "./ufrj-fisica-3-p1-2026-1";
import { f4_p1_2023_1 } from "./ufrj-fisica-4-p1-2023-1";
import { f4_p1_2023_2_a } from "./ufrj-fisica-4-p1-2023-2";
import { f4_p1_2024_1 } from "./ufrj-fisica-4-p1-2024-1";
import { f4_p1_2024_2_a } from "./ufrj-fisica-4-p1-2024-2";
import { f4_p1_2025_1 } from "./ufrj-fisica-4-p1-2025-1";
import { f4_p1_2025_2 } from "./ufrj-fisica-4-p1-2025-2";
import { f4_p1_2026_1_a, f4_p1_2026_1_b, f4_p1_2026_1_c } from "./ufrj-fisica-4-p1-2026-1";

export type { Exam, ExamQuestion } from "./types";

/** Provas anteriores de cada curso (pelo slug do curso). */
const EXAMS: Record<string, Exam[]> = {
  "ufrj-calculo-1": ufrjCalculo1Exams,
  "ufrj-calculo-2": [
    c2_p1_2026_1,
    c2_p1_2025_2,
    c2_p1_2025_1,
    c2_p1_2024_2,
    c2_p1_2024_1,
    c2_p1_2023_2,
    c2_p1_2023_1,
    c2_p1_2022_2,
    c2_p1_2022_1,
    c2_p1_2020_2,
    c2_p2_2026_1,
    c2_p2_2025_2,
    c2_p2_2025_1,
    c2_p2_2024_2,
  ],
  "ufrj-pre-calculo": [preCalculo_p1_2026_1],
  "ufrj-calculo-3": [c3_p1_2026_2, c3_p1_2026_1, c3_p1_2025_2, c3_p1_2025_1, c3_p1_2024_2, c3_p1_2024_1, c3_p1_2023_2, c3_p1_2023_1, c3_p1_2022_2, c3_p1_2022_1, c3_p2_2026_1, c3_p2_2025_2, c3_p2_2025_1, c3_p2_2024_1, c3_p2_2023_1],
  "ufrj-fisica-3": [f3_p1_2026_1, f3_p1_2025_2, f3_p1_2025_1, f3_p1_2024_2_a, f3_p1_2024_1, f3_p1_2023_2_c, f3_p1_2023_1],
  "ufrj-fisica-4": [
    f4_p1_2026_1_a,
    f4_p1_2026_1_b,
    f4_p1_2026_1_c,
    f4_p1_2025_2,
    f4_p1_2025_1,
    f4_p1_2024_2_a,
    f4_p1_2024_1,
    f4_p1_2023_2_a,
    f4_p1_2023_1,
  ],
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

export function findExam(courseSlug: string, examSlug: string): Exam | undefined {
  return examsOf(courseSlug).find((exam) => exam.slug === examSlug);
}
