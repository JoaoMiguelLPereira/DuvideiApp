import { z } from "zod";

export const MAX_MESSAGE = 2000;

export const sendMessageSchema = z.object({
  text: z
    .string()
    .trim()
    .min(1, "Escreva a mensagem")
    .max(MAX_MESSAGE, `Use no máximo ${MAX_MESSAGE} caracteres`),
});

export type SendMessageInput = z.infer<typeof sendMessageSchema>;
