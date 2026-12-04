import { z } from "zod";

export const FEEDBACK_CATEGORIES = [
  "GERAL",
  "AULAS",
  "PROVAS",
  "CRONOMETRO",
  "CRONOGRAMA",
  "GRUPOS",
  "FEED",
  "BIBLIOTECA",
  "VISUAL",
  "BUG",
  "IDEIA",
] as const;
export type FeedbackCategoryValue = (typeof FEEDBACK_CATEGORIES)[number];

export const feedbackCategoryLabels: Record<FeedbackCategoryValue, string> = {
  GERAL: "O site em geral",
  AULAS: "Aulas",
  PROVAS: "Provas anteriores",
  CRONOMETRO: "Cronômetro e painel",
  CRONOGRAMA: "Cronograma",
  GRUPOS: "Grupos de estudo",
  FEED: "Feed e pessoas",
  BIBLIOTECA: "Biblioteca de PDFs",
  VISUAL: "Visual e facilidade de uso",
  BUG: "Achei um erro",
  IDEIA: "Tenho uma ideia",
};

export const MAX_FEEDBACK_MESSAGE = 2000;

export const feedbackSchema = z.object({
  rating: z.number().int().min(1, "Dê uma nota").max(5),
  category: z.enum(FEEDBACK_CATEGORIES),
  message: z
    .string()
    .trim()
    .min(5, "Conte um pouco mais (pelo menos 5 letras)")
    .max(MAX_FEEDBACK_MESSAGE, "Texto muito longo"),
  page: z.string().max(200).nullish(),
});
export type FeedbackInput = z.infer<typeof feedbackSchema>;
