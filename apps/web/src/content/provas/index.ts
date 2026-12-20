import { calculo3P1Notes } from "./notas-calculo-3-p1";
import { calculo3P2P3Notes } from "./notas-calculo-3-p2-p3";
import { calculo3PFNotes } from "./notas-calculo-3-pf";
import type { Exam, ExamNotes } from "./types";
import { ufrjCalculo1Exams } from "./ufrj-calculo-1";
import { c2_p1_2025_1, c2_p1_2025_2, c2_p1_2026_1 } from "./ufrj-calculo-2-p1";
import { c2_p1_2020_2, c2_p1_2022_1, c2_p1_2022_2 } from "./ufrj-calculo-2-p1-2020-2022";
import { c2_p1_2023_1, c2_p1_2023_2, c2_p1_2024_1, c2_p1_2024_2 } from "./ufrj-calculo-2-p1-2023-2024";
import { c2_p2_2024_2, c2_p2_2025_1, c2_p2_2025_2, c2_p2_2026_1 } from "./ufrj-calculo-2-p2";
import { c2_p2_2023_1, c2_p2_2023_2, c2_p2_2024_1 } from "./ufrj-calculo-2-p2-2023-2024";
import { c2_pf_2024_1, c2_pf_2024_2, c2_pf_2025_1, c2_pf_2025_2, c2_pf_2026_1 } from "./ufrj-calculo-2-pf";
import {
  c4_p1_2023_1,
  c4_p1_2023_2,
  c4_p1_2024_1,
  c4_p1_2024_2,
  c4_p1_2025_1,
  c4_p1_2025_2,
  c4_p1_2026_1,
} from "./ufrj-calculo-4-p1";
import { c4_p2_2024_1, c4_p2_2024_2, c4_p2_2025_1, c4_p2_2025_2, c4_p2_2026_1 } from "./ufrj-calculo-4-p2";
import { c4_pf_2024_1, c4_pf_2024_2, c4_pf_2025_1, c4_pf_2025_2, c4_pf_2026_1 } from "./ufrj-calculo-4-pf";
import { c3_p1_2025_1, c3_p1_2025_2, c3_p1_2026_1, c3_p1_2026_2 } from "./ufrj-calculo-3-p1";
import { c3_p1_2023_1, c3_p1_2023_2, c3_p1_2024_1, c3_p1_2024_2 } from "./ufrj-calculo-3-p1-2023-2024";
import { c3_p1_2022_1, c3_p1_2022_2 } from "./ufrj-calculo-3-p1-2022";
import { c3_p2_2023_1, c3_p2_2024_1, c3_p2_2025_1, c3_p2_2025_2, c3_p2_2026_1 } from "./ufrj-calculo-3-p2";
import { c3_p2_2022_1, c3_p2_2022_2 } from "./ufrj-calculo-3-p2-2022";
import { c3_p3_2024_2 } from "./ufrj-calculo-3-p3";
import { c3_pf_2026_1, c3_pf_2025_2, c3_pf_2025_1, c3_pf_2024_2, c3_pf_2024_1, c3_pf_2023_2, c3_pf_2023_1 } from "./ufrj-calculo-3-pf";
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
import { f4_p2_2024_1_a, f4_p2_2024_2_a, f4_p2_2025_1, f4_p2_2025_2 } from "./ufrj-fisica-4-p2";
import { f4_pf_2024_2_a, f4_pf_2025_1 } from "./ufrj-fisica-4-pf";
import { al_p1_2026_1, al_p1_2026_2 } from "./ufrj-algebra-linear-p1";
import { al_p2_2026_1, al_p2_2026_2 } from "./ufrj-algebra-linear-p2";
import { al_p3_2026_1 } from "./ufrj-algebra-linear-p3";
import { pe_p1_2026_2 } from "./ufrj-probabilidade-p1";
import { f4_p1_2026_1_a, f4_p1_2026_1_b, f4_p1_2026_1_c } from "./ufrj-fisica-4-p1-2026-1";

import { applyExamNotes } from "./utils";
export { correctOption, EXAM_SOURCES, type Exam, type ExamQuestion } from "./utils";
export { loadExamsOf } from "./loader";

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
    c2_p2_2024_1,
    c2_p2_2023_2,
    c2_p2_2023_1,
    c2_pf_2026_1,
    c2_pf_2025_2,
    c2_pf_2025_1,
    c2_pf_2024_2,
    c2_pf_2024_1,
  ],
  "ufrj-pre-calculo": [preCalculo_p1_2026_1],
  "ufrj-probabilidade": [pe_p1_2026_2],
  "ufrj-algebra-linear": [al_p1_2026_2, al_p1_2026_1, al_p2_2026_2, al_p2_2026_1, al_p3_2026_1],
  "ufrj-calculo-3": [c3_p1_2026_2, c3_p1_2026_1, c3_p1_2025_2, c3_p1_2025_1, c3_p1_2024_2, c3_p1_2024_1, c3_p1_2023_2, c3_p1_2023_1, c3_p1_2022_2, c3_p1_2022_1, c3_p2_2026_1, c3_p2_2025_2, c3_p2_2025_1, c3_p2_2024_1, c3_p2_2023_1, c3_p2_2022_2, c3_p2_2022_1, c3_p3_2024_2, c3_pf_2026_1, c3_pf_2025_2, c3_pf_2025_1, c3_pf_2024_2, c3_pf_2024_1, c3_pf_2023_2, c3_pf_2023_1],
  "ufrj-calculo-4": [c4_p1_2026_1, c4_p1_2025_2, c4_p1_2025_1, c4_p1_2024_2, c4_p1_2024_1, c4_p1_2023_2, c4_p1_2023_1, c4_p2_2026_1, c4_p2_2025_2, c4_p2_2025_1, c4_p2_2024_2, c4_p2_2024_1, c4_pf_2026_1, c4_pf_2025_2, c4_pf_2025_1, c4_pf_2024_2, c4_pf_2024_1],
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
    f4_p2_2025_2,
    f4_p2_2025_1,
    f4_p2_2024_2_a,
    f4_p2_2024_1_a,
    f4_pf_2025_1,
    f4_pf_2024_2_a,
  ],
};

/** Notas didáticas (entendendo, dica, armadilhas, receita) escritas à parte. */
const NOTES: Record<string, ExamNotes[]> = {
  "ufrj-calculo-3": [calculo3P1Notes, calculo3P2P3Notes, calculo3PFNotes],
};

const EXAMS_WITH_NOTES: Record<string, Exam[]> = Object.fromEntries(
  Object.entries(EXAMS).map(([courseSlug, exams]) => [
    courseSlug,
    applyExamNotes(courseSlug, exams, NOTES[courseSlug]),
  ]),
);

export function examsOf(courseSlug: string): Exam[] {
  return EXAMS_WITH_NOTES[courseSlug] ?? [];
}

export function findExam(courseSlug: string, examSlug: string): Exam | undefined {
  return examsOf(courseSlug).find((exam) => exam.slug === examSlug);
}
