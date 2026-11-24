import { z } from "zod";

/** Período letivo: "2026.1" (janeiro a junho) ou "2026.2" (julho a dezembro). */
export const termSchema = z.string().regex(/^20\d{2}\.[12]$/, "Período inválido");

export const enrollmentSchema = z.object({
  subjectId: z.string().min(1, "Escolha a matéria").max(64),
  term: termSchema,
});

export type EnrollmentInput = z.infer<typeof enrollmentSchema>;

/** Período de um dia no formato YYYY-MM-DD. */
export function termOf(isoDate: string): string {
  const [year, month] = isoDate.split("-").map(Number);
  return `${year}.${(month ?? 1) <= 6 ? 1 : 2}`;
}

/** Soma (ou subtrai) períodos. */
export function addTerms(term: string, delta: number): string {
  const [year, half] = term.split(".").map(Number);
  const index = (year ?? 2000) * 2 + ((half ?? 1) - 1) + delta;
  return `${Math.floor(index / 2)}.${(index % 2) + 1}`;
}
