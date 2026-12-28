import { cache } from "react";

import {
  addDays,
  computeBestStreak,
  computeStreak,
  dayKey,
  DEFAULT_TIME_ZONE,
} from "@respondeaki/core";
import { prisma } from "@respondeaki/db";

/** Sessão de cronômetro que acende o fogo: pelo menos isto, e postada no feed. */
export const STREAK_MIN_SECONDS = 10 * 60;

export type StudyStreak = {
  /** dias seguidos até hoje (ou até ontem, se hoje ainda não acendeu) */
  streak: number;
  bestStreak: number;
  /** o fogo de hoje já acendeu */
  litToday: boolean;
  /** últimos 7 dias, do mais antigo para hoje */
  week: { date: string; lit: boolean }[];
  /** fuso da pessoa (para saber se já é noite, por exemplo) */
  timeZone: string;
};

async function timeZoneOf(userId: string): Promise<string> {
  const user = await prisma.user.findUnique({
    where: { id: userId },
    select: { timezone: true },
  });
  return user?.timezone ?? DEFAULT_TIME_ZONE;
}

/** Guarda que a pessoa estudou flashcards no dia (no fuso dela). */
export async function markFlashcardDay(userId: string, when: Date) {
  const day = dayKey(when, await timeZoneOf(userId));
  await prisma.flashcardDay.upsert({
    where: { userId_day: { userId, day } },
    create: { userId, day },
    update: {},
  });
}

/**
 * O fogo da sequência. Um dia acende quando a pessoa:
 *  - postou no feed uma sessão de cronômetro de pelo menos 10 minutos, ou
 *  - estudou flashcards.
 * Hoje sem estudo não quebra a sequência (o fogo só fica cinza); um dia
 * inteiro sem estudo zera.
 */
export const getStudyStreak = cache(async function getStudyStreak(
  userId: string,
): Promise<StudyStreak> {
  const [timeZone, sessions, flashcardDays] = await Promise.all([
    timeZoneOf(userId),
    prisma.studySession.findMany({
      where: {
        userId,
        status: "DONE",
        durationSeconds: { gte: STREAK_MIN_SECONDS },
        feedPost: { isNot: null },
      },
      select: { startedAt: true },
    }),
    prisma.flashcardDay.findMany({
      where: { userId },
      select: { day: true },
    }),
  ]);

  const days = new Set(flashcardDays.map((row) => row.day));
  for (const session of sessions) days.add(dayKey(session.startedAt, timeZone));

  const today = dayKey(new Date(), timeZone);
  return {
    streak: computeStreak(days, today),
    bestStreak: computeBestStreak(days),
    litToday: days.has(today),
    timeZone,
    week: Array.from({ length: 7 }, (_, index) => {
      const date = addDays(today, index - 6);
      return { date, lit: days.has(date) };
    }),
  };
});
