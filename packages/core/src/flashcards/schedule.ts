/**
 * Revisão espaçada (uma versão simples do SM-2). Cada resposta diz quando o
 * cartão volta: errou, volta em minutos; acertou, o intervalo cresce.
 */
export const FLASHCARD_RATINGS = ["AGAIN", "HARD", "GOOD", "EASY"] as const;
export type FlashcardRating = (typeof FLASHCARD_RATINGS)[number];

export const FLASHCARD_RATING_LABEL: Record<FlashcardRating, string> = {
  AGAIN: "Errei",
  HARD: "Difícil",
  GOOD: "Bom",
  EASY: "Fácil",
};

export type FlashcardState = {
  /** dias até a próxima revisão (0 enquanto está reaprendendo) */
  intervalDays: number;
  /** facilidade × 100; começa em 250 */
  ease: number;
  /** acertos seguidos */
  reps: number;
  lapses: number;
};

export const NEW_FLASHCARD_STATE: FlashcardState = {
  intervalDays: 0,
  ease: 250,
  reps: 0,
  lapses: 0,
};

const MIN_EASE = 130;
const DAY_MS = 24 * 60 * 60 * 1000;
/** errou: o cartão volta daqui a pouco */
const RELEARN_MS = 10 * 60 * 1000;

export function scheduleFlashcard(
  state: FlashcardState,
  rating: FlashcardRating,
  now: Date = new Date(),
): FlashcardState & { dueAt: Date } {
  if (rating === "AGAIN") {
    return {
      intervalDays: 0,
      ease: Math.max(MIN_EASE, state.ease - 20),
      reps: 0,
      lapses: state.lapses + (state.reps > 0 ? 1 : 0),
      dueAt: new Date(now.getTime() + RELEARN_MS),
    };
  }

  let interval: number;
  let ease = state.ease;
  if (rating === "HARD") {
    interval = Math.max(1, Math.round(state.intervalDays * 1.2));
    ease = Math.max(MIN_EASE, ease - 15);
  } else {
    interval =
      state.reps === 0
        ? 1
        : state.reps === 1
          ? 3
          : Math.round(state.intervalDays * (ease / 100));
    if (rating === "EASY") {
      interval = Math.round(interval * 1.3) + 1;
      ease += 15;
    }
  }
  // nunca menor que o intervalo anterior quando acerta
  interval = Math.max(interval, rating === "HARD" ? 1 : state.intervalDays + 1);

  return {
    intervalDays: interval,
    ease,
    reps: state.reps + 1,
    lapses: state.lapses,
    dueAt: new Date(now.getTime() + interval * DAY_MS),
  };
}

/** Texto curto para o botão: "10 min", "1 dia", "4 dias". */
export function describeNextReview(
  state: FlashcardState,
  rating: FlashcardRating,
): string {
  const next = scheduleFlashcard(state, rating, new Date(0));
  if (next.intervalDays === 0) return "10 min";
  if (next.intervalDays < 30) {
    return `${next.intervalDays} ${next.intervalDays === 1 ? "dia" : "dias"}`;
  }
  const months = Math.round(next.intervalDays / 30);
  return `${months} ${months === 1 ? "mês" : "meses"}`;
}
