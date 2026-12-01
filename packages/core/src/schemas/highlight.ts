import { z } from "zod";

import { FEED_PHOTO_MAX_SIDE } from "./feed";

/** Quantas fotos cada pessoa pode deixar fixadas no perfil. */
export const MAX_PROFILE_HIGHLIGHTS = 6;
export const MAX_HIGHLIGHT_CAPTION = 140;

/** Do que é a foto, na ordem em que aparecem para escolher. */
export const PROFILE_HIGHLIGHT_KINDS = [
  "RESEARCH",
  "PROJECT",
  "WORK",
  "EXTENSION",
  "OTHER",
] as const;

export type ProfileHighlightKind = (typeof PROFILE_HIGHLIGHT_KINDS)[number];

export const PROFILE_HIGHLIGHT_KIND_LABEL: Record<ProfileHighlightKind, string> = {
  RESEARCH: "Pesquisa",
  PROJECT: "Projeto",
  WORK: "Trabalho",
  EXTENSION: "Extensão",
  OTHER: "Outro",
};

const photoSide = z.coerce.number().int().min(1).max(FEED_PHOTO_MAX_SIDE);

export const createHighlightSchema = z.object({
  kind: z.enum(PROFILE_HIGHLIGHT_KINDS).default("OTHER"),
  caption: z
    .string()
    .trim()
    .max(MAX_HIGHLIGHT_CAPTION, `Use no máximo ${MAX_HIGHLIGHT_CAPTION} caracteres`)
    .nullish(),
  photoWidth: photoSide,
  photoHeight: photoSide,
});

export type CreateHighlightInput = z.infer<typeof createHighlightSchema>;
