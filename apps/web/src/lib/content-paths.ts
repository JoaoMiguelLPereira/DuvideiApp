import { createHmac, randomBytes, timingSafeEqual } from "node:crypto";
import { cache } from "react";

import { courses, type Course } from "@/content/aulas";
import type { Lesson } from "@/content/aulas/types";
import { calculo1, type Topic } from "@/content/calculo-1";
import { deckOf, type Flashcard } from "@/content/flashcards";
import { loadExamsOf } from "@/content/provas/loader";
import type { Exam } from "@/content/provas/types";
import { simuladosOf, type Simulado } from "@/content/simulados";

export type MaterialKind =
  | "course"
  | "lesson"
  | "exam"
  | "flashcard-course"
  | "flashcard-lesson"
  | "exercise-topic"
  | "simulado";

const SHA256_HEX_RE = /^[0-9a-f]{64}$/;

const globalForHash = globalThis as typeof globalThis & {
  __contentHashSecret?: string;
};

function getHashSecret(): string {
  const configured = process.env.CONTENT_HASH_SECRET || process.env.AUTH_SECRET;
  if (configured && configured.length > 0) return configured;
  if (!globalForHash.__contentHashSecret) {
    globalForHash.__contentHashSecret = randomBytes(32).toString("hex");
  }
  return globalForHash.__contentHashSecret;
}

export function isSha256Token(value: string): boolean {
  return SHA256_HEX_RE.test(value);
}

/**
 * Gera um identificador HMAC-SHA256 (64 hex) por usuário e recurso para evitar
 * enumeração/scraping por slugs previsíveis nas rotas de materiais.
 */
export function materialToken(
  userId: string,
  kind: MaterialKind,
  resourceId: string,
): string {
  return createHmac("sha256", getHashSecret())
    .update(`${userId}\0${kind}\0${resourceId}`)
    .digest("hex");
}

function matchesToken(expectedHex: string, candidate: string): boolean {
  if (!SHA256_HEX_RE.test(candidate)) return false;
  const expected = Buffer.from(expectedHex, "hex");
  const received = Buffer.from(candidate, "hex");
  if (expected.length !== received.length) return false;
  return timingSafeEqual(expected, received);
}

export function coursePath(userId: string, courseSlug: string): string {
  return `/aulas/${materialToken(userId, "course", courseSlug)}`;
}

export function lessonPath(
  userId: string,
  courseSlug: string,
  lessonSlug: string,
): string {
  return `/aulas/${materialToken(userId, "course", courseSlug)}/${materialToken(
    userId,
    "lesson",
    `${courseSlug}\0${lessonSlug}`,
  )}`;
}

export function examsPath(userId: string, courseSlug: string): string {
  return `/aulas/${materialToken(userId, "course", courseSlug)}/provas`;
}

export function examPath(
  userId: string,
  courseSlug: string,
  examSlug: string,
): string {
  return `/aulas/${materialToken(userId, "course", courseSlug)}/provas/${materialToken(
    userId,
    "exam",
    `${courseSlug}\0${examSlug}`,
  )}`;
}

export function simuladoPath(
  userId: string,
  courseSlug: string,
  simuladoSlug: string,
): string {
  return `/aulas/${materialToken(userId, "course", courseSlug)}/simulados/${materialToken(
    userId,
    "simulado",
    `${courseSlug}\0${simuladoSlug}`,
  )}`;
}

export function flashcardsCoursePath(
  userId: string,
  courseSlug: string,
): string {
  return `/flashcards/${materialToken(userId, "flashcard-course", courseSlug)}`;
}

export function flashcardsLessonToken(
  userId: string,
  courseSlug: string,
  lessonSlug: string,
): string {
  return materialToken(
    userId,
    "flashcard-lesson",
    `${courseSlug}\0${lessonSlug}`,
  );
}

export function exerciseTopicPath(userId: string, topicSlug: string): string {
  return `/biblioteca/exercicios/${materialToken(
    userId,
    "exercise-topic",
    topicSlug,
  )}`;
}

export const resolveCourseByToken = cache(function resolveCourseByToken(
  userId: string,
  token: string,
): Course | undefined {
  if (!SHA256_HEX_RE.test(token)) return undefined;
  return courses.find((item) =>
    matchesToken(materialToken(userId, "course", item.slug), token),
  );
});

export const resolveLessonByToken = cache(function resolveLessonByToken(
  userId: string,
  course: Course,
  token: string,
): Lesson | undefined {
  if (!SHA256_HEX_RE.test(token)) return undefined;
  return course.lessons.find((lesson) =>
    matchesToken(
      materialToken(userId, "lesson", `${course.slug}\0${lesson.slug}`),
      token,
    ),
  );
});

export const resolveExamByToken = cache(async function resolveExamByToken(
  userId: string,
  courseSlug: string,
  token: string,
): Promise<Exam | undefined> {
  if (!SHA256_HEX_RE.test(token)) return undefined;
  const exams = await loadExamsOf(courseSlug);
  return exams.find((exam) =>
    matchesToken(
      materialToken(userId, "exam", `${courseSlug}\0${exam.slug}`),
      token,
    ),
  );
});

export const resolveFlashcardDeckByToken = cache(
  function resolveFlashcardDeckByToken(
    userId: string,
    token: string,
  ): { course: Course; cards: Flashcard[] } | null {
    if (!SHA256_HEX_RE.test(token)) return null;
    const course = courses.find((item) =>
      matchesToken(
        materialToken(userId, "flashcard-course", item.slug),
        token,
      ),
    );
    if (!course) return null;
    const cards = deckOf(course);
    return cards.length > 0 ? { course, cards } : null;
  },
);

export const resolveFlashcardLessonByToken = cache(
  function resolveFlashcardLessonByToken(
    userId: string,
    course: Course,
    token: string,
  ): Lesson | undefined {
    if (!SHA256_HEX_RE.test(token)) return undefined;
    return course.lessons.find((lesson) =>
      matchesToken(
        materialToken(
          userId,
          "flashcard-lesson",
          `${course.slug}\0${lesson.slug}`,
        ),
        token,
      ),
    );
  },
);

export const resolveExerciseTopicByToken = cache(
  function resolveExerciseTopicByToken(
    userId: string,
    token: string,
  ): Topic | undefined {
    if (!SHA256_HEX_RE.test(token)) return undefined;
    return calculo1.find((topic) =>
      matchesToken(materialToken(userId, "exercise-topic", topic.slug), token),
    );
  },
);

export const resolveSimuladoByToken = cache(function resolveSimuladoByToken(
  userId: string,
  course: Course,
  token: string,
): Simulado | undefined {
  if (!SHA256_HEX_RE.test(token)) return undefined;
  return simuladosOf(course).find((simulado) =>
    matchesToken(
      materialToken(userId, "simulado", `${course.slug}\0${simulado.slug}`),
      token,
    ),
  );
});
