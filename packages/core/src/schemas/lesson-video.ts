import { z } from "zod";

const ID = /^[A-Za-z0-9_-]{11}$/;
const HOSTS = new Set([
  "youtube.com",
  "www.youtube.com",
  "m.youtube.com",
  "music.youtube.com",
  "youtube-nocookie.com",
  "www.youtube-nocookie.com",
]);
/** /embed/ID, /shorts/ID, /live/ID e /v/ID */
const PATH_PREFIXES = ["embed", "shorts", "live", "v"];

/**
 * Tira o ID do vídeo de qualquer link do YouTube que a pessoa cola
 * (watch?v=, youtu.be/, shorts, embed, live) ou do próprio ID de 11 letras.
 * Devolve null quando não é um vídeo do YouTube.
 */
export function parseYouTubeId(input: string): string | null {
  const value = input.trim();
  if (ID.test(value)) return value;

  let url: URL;
  try {
    url = new URL(/^[a-z]+:\/\//i.test(value) ? value : `https://${value}`);
  } catch {
    return null;
  }
  if (url.protocol !== "https:" && url.protocol !== "http:") return null;

  const host = url.hostname.toLowerCase();
  const parts = url.pathname.split("/").filter(Boolean);
  let candidate: string | undefined;

  if (host === "youtu.be" || host === "www.youtu.be") {
    candidate = parts[0];
  } else if (HOSTS.has(host)) {
    if (parts[0] === "watch") candidate = url.searchParams.get("v") ?? undefined;
    else if (parts[0] && PATH_PREFIXES.includes(parts[0])) candidate = parts[1];
  }

  return candidate && ID.test(candidate) ? candidate : null;
}

/** Endereço do player sem cookies de rastreio e sem sugerir vídeos de outros canais. */
export function youtubeEmbedUrl(id: string): string {
  return `https://www.youtube-nocookie.com/embed/${id}?rel=0`;
}

export function youtubeWatchUrl(id: string): string {
  return `https://www.youtube.com/watch?v=${id}`;
}

const slug = z.string().trim().min(1).max(120);

export const lessonVideoKeySchema = z.object({
  courseSlug: slug,
  lessonSlug: slug,
  /** parte da aula (id da seção) com vídeo próprio; vazio = a aula inteira */
  sectionId: z.string().trim().max(120).default(""),
});

export const lessonVideoSchema = lessonVideoKeySchema.extend({
  url: z
    .string()
    .trim()
    .max(500)
    .refine((value) => parseYouTubeId(value) !== null, "Link do YouTube inválido"),
  free: z.boolean().default(false),
});
export type LessonVideoInput = z.infer<typeof lessonVideoSchema>;
