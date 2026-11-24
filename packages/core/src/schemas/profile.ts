import { z } from "zod";

export const updateProfileSchema = z.object({
  bio: z.string().trim().max(300, "Bio muito longa").nullable().optional(),
  institutionId: z.string().min(1).max(64).nullable().optional(),
  courseId: z.string().min(1).max(64).nullable().optional(),
});

export type UpdateProfileInput = z.infer<typeof updateProfileSchema>;
