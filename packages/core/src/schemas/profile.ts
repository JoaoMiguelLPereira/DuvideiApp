import { z } from "zod";

/**
 * Aceita "fulano", "@fulano" ou um link do perfil e devolve só o usuário.
 * Usuário do Instagram: letras, números, ponto e sublinhado, até 30.
 */
export function normalizeInstagram(value: string): string {
  return value
    .trim()
    .replace(/^(https?:\/\/)?(www\.)?(instagram\.com|instagr\.am)\//i, "")
    .replace(/^@/, "")
    .replace(/[/?#].*$/, "")
    .toLowerCase();
}

export const INSTAGRAM_PATTERN = /^[a-z0-9._]{1,30}$/;

export const updateProfileSchema = z.object({
  bio: z.string().trim().max(300, "Bio muito longa").nullable().optional(),
  /** Slugs do catálogo de engenharia; null limpa o campo. */
  institution: z.string().min(1).max(100).nullable().optional(),
  course: z.string().min(1).max(100).nullable().optional(),
  /** Usuário do Instagram, sem @; vazio ou null limpa o campo. */
  instagram: z
    .string()
    .max(100)
    .transform(normalizeInstagram)
    .refine(
      (value) => value === "" || INSTAGRAM_PATTERN.test(value),
      "Usuário do Instagram inválido",
    )
    .transform((value) => value || null)
    .nullable()
    .optional(),
});

export type UpdateProfileInput = z.infer<typeof updateProfileSchema>;
