import {
  NEW_FLASHCARD_STATE,
  scheduleFlashcard,
  type FlashcardRating,
  type FlashcardState,
} from "@respondeaki/core";
import { prisma } from "@respondeaki/db";

import { findDeck, type Flashcard } from "@/content/flashcards";
import { markFlashcardDay } from "@/server/streak";
import {
  FREE_FLASHCARDS_PER_DAY,
  isPremium,
  startOfTodaySaoPaulo,
} from "@/server/premium";

/** Cartões novos por sessão de estudo, para não virar uma maratona. */
export const NEW_CARDS_PER_SESSION = 20;
/** Teto de cartões numa sessão (revisões vencidas primeiro). */
const MAX_SESSION_CARDS = 60;

export class FlashcardError extends Error {
  constructor(
    message: string,
    readonly status: number,
  ) {
    super(message);
  }
}

type Progress = FlashcardState & { dueAt: Date };

async function progressOf(
  userId: string,
  courseSlug: string,
): Promise<Map<string, Progress>> {
  const rows = await prisma.flashcardProgress.findMany({
    where: { userId, courseSlug },
    select: {
      cardId: true,
      intervalDays: true,
      ease: true,
      reps: true,
      lapses: true,
      dueAt: true,
    },
  });
  return new Map(rows.map(({ cardId, ...state }) => [cardId, state]));
}

export type DeckCounts = { total: number; fresh: number; due: number; learning: number };

function countCards(cards: Flashcard[], progress: Map<string, Progress>, now: Date): DeckCounts {
  const counts: DeckCounts = { total: cards.length, fresh: 0, due: 0, learning: 0 };
  for (const card of cards) {
    const state = progress.get(card.id);
    if (!state) counts.fresh++;
    else if (state.dueAt <= now) counts.due++;
    else counts.learning++;
  }
  return counts;
}

/** Números do baralho inteiro e de cada aula. */
export async function getDeckOverview(userId: string, courseSlug: string) {
  const deck = findDeck(courseSlug);
  if (!deck) return null;
  const progress = await progressOf(userId, courseSlug);
  const now = new Date();

  const lessons = deck.course.lessons
    .map((lesson) => {
      const cards = deck.cards.filter((card) => card.lessonSlug === lesson.slug);
      return { slug: lesson.slug, title: lesson.title, ...countCards(cards, progress, now) };
    })
    .filter((lesson) => lesson.total > 0);

  return { course: deck.course, ...countCards(deck.cards, progress, now), lessons };
}

/** Só os números (para a lista de baralhos), numa consulta. */
export async function getDueCounts(
  userId: string,
  decks: { slug: string; cards: Flashcard[] }[],
): Promise<Map<string, DeckCounts>> {
  const rows = await prisma.flashcardProgress.findMany({
    where: { userId, courseSlug: { in: decks.map((deck) => deck.slug) } },
    select: { courseSlug: true, cardId: true, intervalDays: true, ease: true, reps: true, lapses: true, dueAt: true },
  });
  const byCourse = new Map<string, Map<string, Progress>>();
  for (const { courseSlug, cardId, ...state } of rows) {
    if (!byCourse.has(courseSlug)) byCourse.set(courseSlug, new Map());
    byCourse.get(courseSlug)!.set(cardId, state);
  }
  const now = new Date();
  return new Map(
    decks.map((deck) => [
      deck.slug,
      countCards(deck.cards, byCourse.get(deck.slug) ?? new Map(), now),
    ]),
  );
}

export type StudyCard = Flashcard & { state: FlashcardState; isNew: boolean };

/** Fila da sessão: revisões vencidas (as mais atrasadas antes), depois novos. */
export async function getStudyQueue(
  userId: string,
  courseSlug: string,
  lessonSlug: string | null,
): Promise<StudyCard[] | null> {
  const deck = findDeck(courseSlug);
  if (!deck) return null;
  const progress = await progressOf(userId, courseSlug);
  const now = new Date();
  const cards = lessonSlug
    ? deck.cards.filter((card) => card.lessonSlug === lessonSlug)
    : deck.cards;

  const due: StudyCard[] = [];
  const fresh: StudyCard[] = [];
  for (const card of cards) {
    const state = progress.get(card.id);
    if (!state) {
      fresh.push({ ...card, state: NEW_FLASHCARD_STATE, isNew: true });
    } else if (state.dueAt <= now) {
      const { dueAt: _dueAt, ...rest } = state;
      due.push({ ...card, state: rest, isNew: false });
    }
  }
  due.sort(
    (a, b) =>
      (progress.get(a.id)?.dueAt.getTime() ?? 0) -
      (progress.get(b.id)?.dueAt.getTime() ?? 0),
  );

  return [...due, ...fresh.slice(0, NEW_CARDS_PER_SESSION)].slice(0, MAX_SESSION_CARDS);
}

/**
 * Quantos cartões diferentes a pessoa ainda pode responder hoje, ou null se
 * não tem limite (premium). Repetir um cartão já respondido hoje não conta.
 */
export async function flashcardsLeftToday(userId: string): Promise<number | null> {
  if (await isPremium(userId)) return null;
  const used = await prisma.flashcardProgress.count({
    where: { userId, reviewedAt: { gte: startOfTodaySaoPaulo() } },
  });
  return Math.max(0, FREE_FLASHCARDS_PER_DAY - used);
}

export async function reviewFlashcard(
  userId: string,
  courseSlug: string,
  cardId: string,
  rating: FlashcardRating,
): Promise<{ dueAt: Date; state: FlashcardState }> {
  const deck = findDeck(courseSlug);
  if (!deck || !deck.cards.some((card) => card.id === cardId)) {
    throw new FlashcardError("Cartão não encontrado.", 404);
  }

  const key = { userId, courseSlug, cardId };
  const current = await prisma.flashcardProgress.findUnique({
    where: { userId_courseSlug_cardId: key },
    select: { intervalDays: true, ease: true, reps: true, lapses: true, reviewedAt: true },
  });

  const alreadyToday = current != null && current.reviewedAt >= startOfTodaySaoPaulo();
  if (!alreadyToday) {
    const left = await flashcardsLeftToday(userId);
    if (left === 0) {
      throw new FlashcardError(
        `O plano grátis tem ${FREE_FLASHCARDS_PER_DAY} flashcards por dia. Volte amanhã ou assine o premium.`,
        402,
      );
    }
  }
  const { dueAt, ...state } = scheduleFlashcard(
    current
      ? {
          intervalDays: current.intervalDays,
          ease: current.ease,
          reps: current.reps,
          lapses: current.lapses,
        }
      : NEW_FLASHCARD_STATE,
    rating,
  );
  const data = { ...state, dueAt, reviewedAt: new Date() };

  await prisma.flashcardProgress.upsert({
    where: { userId_courseSlug_cardId: key },
    create: { ...key, ...data },
    update: data,
  });
  await markFlashcardDay(userId, data.reviewedAt);
  return { dueAt, state };
}
