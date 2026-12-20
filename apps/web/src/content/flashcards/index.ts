import { createHash } from "node:crypto";

import { courses, findCourse, type Course } from "@/content/aulas";
import type { Lesson } from "@/content/aulas/types";

/**
 * Flashcards prontos, tirados das aulas: cada fórmula vira um cartão
 * ("qual é a fórmula?") e cada exemplo resolvido vira outro (enunciado na
 * frente, resposta atrás). Texto com LaTeX entre $...$ ou $$...$$.
 */
export type Flashcard = {
  /** estável enquanto o texto da frente não mudar */
  id: string;
  lessonSlug: string;
  lessonTitle: string;
  kind: "formula" | "example";
  front: string;
  back: string;
  /** passo a passo, para quem quiser ver depois de virar */
  steps?: string[];
};

function cardId(lessonSlug: string, front: string): string {
  return createHash("sha1").update(`${lessonSlug}\n${front}`).digest("hex").slice(0, 16);
}

const decks = new Map<string, Flashcard[]>();

function cardsFromLesson(lesson: Lesson, seen: Set<string>): Flashcard[] {
  const cards: Flashcard[] = [];
  for (const section of lesson.sections) {
    for (const block of section.blocks) {
      let card: Omit<Flashcard, "id" | "lessonSlug" | "lessonTitle"> | null = null;
      // "Exemplo" em bloco de fórmula é ilustração, não algo para decorar
      if (block.type === "formula" && !/^exemplo/i.test(block.title)) {
        card = { kind: "formula", front: block.title, back: block.text };
      } else if (block.type === "example") {
        card = {
          kind: "example",
          front: block.statement,
          back: block.answer,
          steps: block.steps,
        };
      }
      if (!card) continue;
      const id = cardId(lesson.slug, card.front);
      if (seen.has(id)) continue;
      seen.add(id);
      cards.push({ id, lessonSlug: lesson.slug, lessonTitle: lesson.title, ...card });
    }
  }
  return cards;
}

/** Os cartões de uma aula isolada, sem precisar varrer o curso inteiro. */
export function lessonCardsOf(lesson: Lesson): Flashcard[] {
  return cardsFromLesson(lesson, new Set<string>());
}

/** Os cartões da matéria, na ordem das aulas. */
export function deckOf(course: Course): Flashcard[] {
  const cached = decks.get(course.slug);
  if (cached) return cached;

  const cards: Flashcard[] = [];
  const seen = new Set<string>();
  for (const lesson of course.lessons) {
    cards.push(...cardsFromLesson(lesson, seen));
  }

  decks.set(course.slug, cards);
  return cards;
}

export function findDeck(courseSlug: string): { course: Course; cards: Flashcard[] } | null {
  const course = findCourse(courseSlug);
  if (!course) return null;
  const cards = deckOf(course);
  return cards.length > 0 ? { course, cards } : null;
}

/** Matérias que têm cartões, para uma faculdade (`null`: as gerais). */
export function deckCoursesOf(institution: string | null): Course[] {
  return courses.filter(
    (course) =>
      (course.institution ?? null) === institution && deckOf(course).length > 0,
  );
}
