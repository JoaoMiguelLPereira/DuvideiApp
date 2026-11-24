import { z } from "zod";

export const updateProfileSchema = z.object({
  bio: z.string().trim().max(300, "Bio muito longa").nullable().optional(),
  /** Slugs do catálogo de engenharia; null limpa o campo. */
  institution: z.string().min(1).max(100).nullable().optional(),
  course: z.string().min(1).max(100).nullable().optional(),
});

export type UpdateProfileInput = z.infer<typeof updateProfileSchema>;
