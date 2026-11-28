import { z } from "zod";

/** Maior lado da foto do feed, em pixels (o browser reduz antes de enviar). */
export const FEED_PHOTO_MAX_SIDE = 1280;
export const MAX_FEED_PHOTO_BYTES = 600 * 1024;
export const MAX_FEED_TEXT = 500;
export const MAX_FEED_COMMENT = 500;

/** Sessões menores que isto não aparecem para publicar. */
export const MIN_FEED_SESSION_SECONDS = 60;

const photoSide = z.coerce.number().int().min(1).max(FEED_PHOTO_MAX_SIDE);

/** Do que é o post, na ordem em que aparecem para escolher. */
export const FEED_POST_KINDS = [
  "STUDY",
  "PROJECT",
  "RESEARCH",
  "EXTENSION",
  "QUESTION",
] as const;

export type FeedPostKind = (typeof FEED_POST_KINDS)[number];

export const FEED_POST_KIND_LABEL: Record<FeedPostKind, string> = {
  STUDY: "Estudo",
  PROJECT: "Projeto",
  RESEARCH: "Pesquisa",
  EXTENSION: "Extensão",
  QUESTION: "Dúvida",
};

export const createFeedPostSchema = z.object({
  kind: z.enum(FEED_POST_KINDS).default("STUDY"),
  sessionId: z.string().min(1).max(64).nullish(),
  text: z
    .string()
    .trim()
    .max(MAX_FEED_TEXT, `Use no máximo ${MAX_FEED_TEXT} caracteres`)
    .nullish(),
  photoWidth: photoSide.optional(),
  photoHeight: photoSide.optional(),
});

export type CreateFeedPostInput = z.infer<typeof createFeedPostSchema>;

export const createFeedCommentSchema = z.object({
  text: z
    .string("Escreva um comentário")
    .trim()
    .min(1, "Escreva um comentário")
    .max(MAX_FEED_COMMENT, `Use no máximo ${MAX_FEED_COMMENT} caracteres`),
});

/** Reduz mantendo a proporção para caber em `max`; nunca amplia. */
export function fitWithin(
  width: number,
  height: number,
  max: number,
): { width: number; height: number } {
  const scale = Math.min(1, max / Math.max(width, height));
  return {
    width: Math.max(1, Math.round(width * scale)),
    height: Math.max(1, Math.round(height * scale)),
  };
}
