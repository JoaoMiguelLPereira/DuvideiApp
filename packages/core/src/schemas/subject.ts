import { z } from "zod";

export const MAX_SUBJECT_NAME = 60;

/** Slug usado para não duplicar matérias que só diferem em acento ou caixa. */
export function slugifySubject(value: string): string {
  return (
    value
      .normalize("NFD")
      .replace(/[̀-ͯ]/g, "")
      .toLowerCase()
      // sem isto "C", "C++" e "C#" virariam a mesma matéria
      .replace(/\+/g, "-plus")
      .replace(/#/g, "-sharp")
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "")
      .slice(0, 80)
  );
}

/**
 * Uma entrada por nome, em ordem alfabética. A mesma matéria existe em vários
 * cursos; fica a que está em `keepId` ou, sem ela, a primeira da lista.
 */
export function uniqueSubjects<T extends { id: string; name: string }>(
  subjects: readonly T[],
  keepId = "",
): T[] {
  const byName = new Map<string, T>();
  for (const subject of subjects) {
    const key = slugifySubject(subject.name);
    if (!byName.has(key) || subject.id === keepId) byName.set(key, subject);
  }
  return [...byName.values()].sort((a, b) =>
    a.name.localeCompare(b.name, "pt-BR", { numeric: true }),
  );
}

export const createSubjectSchema = z.object({
  name: z
    .string()
    .trim()
    .transform((value) => value.replace(/\s+/g, " "))
    .pipe(
      z
        .string()
        .min(2, "O nome precisa ter ao menos 2 caracteres")
        .max(MAX_SUBJECT_NAME, `Use no máximo ${MAX_SUBJECT_NAME} caracteres`)
        .refine(
          (value) => /[a-z]/.test(slugifySubject(value)),
          "Digite o nome da matéria",
        ),
    ),
});

export type CreateSubjectInput = z.infer<typeof createSubjectSchema>;
