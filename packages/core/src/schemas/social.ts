import { z } from "zod";

export const createPostSchema = z.object({
  title: z
    .string()
    .trim()
    .min(8, "Resuma a dúvida em pelo menos 8 caracteres")
    .max(140, "Título muito longo"),
  body: z
    .string()
    .trim()
    .min(20, "Descreva a dúvida com pelo menos 20 caracteres")
    .max(20_000, "Texto muito longo"),
  subjectId: z.string().min(1).max(64).nullish(),
});

export type CreatePostInput = z.infer<typeof createPostSchema>;

export const createAnswerSchema = z.object({
  body: z
    .string()
    .trim()
    .min(10, "A resposta precisa ter pelo menos 10 caracteres")
    .max(20_000, "Texto muito longo"),
});

export type CreateAnswerInput = z.infer<typeof createAnswerSchema>;

export const voteSchema = z.object({
  targetType: z.enum(["POST", "ANSWER"]),
  targetId: z.string().min(1).max(64),
  value: z.union([z.literal(1), z.literal(-1)]),
});

export type VoteInput = z.infer<typeof voteSchema>;
