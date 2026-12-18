import { findCourse } from "@/content/aulas";
import { coursePath, lessonPath } from "@/lib/content-paths";

export type ReelTarget =
  | { kind: "lesson"; courseSlug: string; lessonSlug: string }
  | { kind: "course"; courseSlug: string }
  | { kind: "path"; path: string };

/**
 * Mapa de rotas curtas `/r/<palavra>` usadas nos CTAs dos Reels e no ManyChat.
 * Cada entrada aponta para a aula (ou área) correspondente no catálogo geral.
 */
export const REEL_SHORT_LINKS: Record<string, ReelTarget> = {
  segredo: { kind: "course", courseSlug: "algebra-linear" },
  luz: { kind: "lesson", courseSlug: "calculo-1", lessonSlug: "integrais" },
  memoria: { kind: "path", path: "/flashcards" },
  gps: {
    kind: "lesson",
    courseSlug: "fisica-4",
    lessonSlug: "relatividade-do-tempo-e-das-distancias",
  },
  google: {
    kind: "lesson",
    courseSlug: "algebra-linear",
    lessonSlug: "autovalores-e-autovetores",
  },
  fila: {
    kind: "lesson",
    courseSlug: "probabilidade",
    lessonSlug: "calculo-de-probabilidades",
  },
  qrcode: {
    kind: "lesson",
    courseSlug: "calculo-numerico",
    lessonSlug: "interpolacao",
  },
  fourier: {
    kind: "lesson",
    courseSlug: "calculo-4",
    lessonSlug: "serie-de-fourier",
  },
  drone: {
    kind: "lesson",
    courseSlug: "controle",
    lessonSlug: "projeto-de-controlador-classico",
  },
  desconto: {
    kind: "lesson",
    courseSlug: "pre-calculo",
    lessonSlug: "porcentagem-e-juros",
  },
  folha: {
    kind: "lesson",
    courseSlug: "pre-calculo",
    lessonSlug: "exponencial-log-trigonometria",
  },
  portas: {
    kind: "lesson",
    courseSlug: "probabilidade",
    lessonSlug: "calculo-de-probabilidades",
  },
  cafe: {
    kind: "lesson",
    courseSlug: "calculo-2",
    lessonSlug: "equacoes-diferenciais",
  },
  foto: {
    kind: "lesson",
    courseSlug: "algebra-linear",
    lessonSlug: "autovalores-e-autovetores",
  },
  onda: {
    kind: "lesson",
    courseSlug: "fisica-2",
    lessonSlug: "mha-e-oscilacoes-forcadas",
  },
  juros: {
    kind: "lesson",
    courseSlug: "pre-calculo",
    lessonSlug: "porcentagem-e-juros",
  },
  formiga: {
    kind: "lesson",
    courseSlug: "fisica-1",
    lessonSlug: "colisoes",
  },
  det: {
    kind: "lesson",
    courseSlug: "algebra-linear",
    lessonSlug: "determinantes",
  },
  caos: {
    kind: "lesson",
    courseSlug: "calculo-2",
    lessonSlug: "equacoes-diferenciais",
  },
  infinito: {
    kind: "lesson",
    courseSlug: "calculo-4",
    lessonSlug: "calculo-do-limite-de-uma-sequencia",
  },
  cubo: {
    kind: "lesson",
    courseSlug: "pre-calculo",
    lessonSlug: "triangulos",
  },
  trilha: {
    kind: "lesson",
    courseSlug: "calculo-4",
    lessonSlug: "calculo-do-limite-de-uma-sequencia",
  },
  curva: {
    kind: "lesson",
    courseSlug: "fisica-1",
    lessonSlug: "conservacao-de-energia",
  },
};

export function normalizeReelSlug(raw: string): string {
  return raw
    .trim()
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9-]/g, "");
}

/**
 * Resolve o destino final (já com token HMAC por usuário) para um slug de Reel.
 * Faz fallback seguro para o curso ou `/aulas` caso uma aula seja renomeada.
 */
export function resolveReelDestination(userId: string, rawSlug: string): string {
  const slug = normalizeReelSlug(rawSlug);
  const target = REEL_SHORT_LINKS[slug];
  if (!target) return "/aulas";

  if (target.kind === "path") return target.path;

  const course = findCourse(target.courseSlug);
  if (!course) return "/aulas";

  if (target.kind === "course") {
    return coursePath(userId, course.slug);
  }

  const lesson = course.lessons.find((l) => l.slug === target.lessonSlug);
  if (!lesson) {
    return coursePath(userId, course.slug);
  }

  return lessonPath(userId, course.slug, lesson.slug);
}
