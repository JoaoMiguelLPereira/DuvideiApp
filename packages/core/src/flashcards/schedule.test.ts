import { describe, expect, it } from "vitest";

import { NEW_FLASHCARD_STATE, scheduleFlashcard } from "./schedule";

const now = new Date("2026-12-01T12:00:00Z");

describe("scheduleFlashcard", () => {
  it("cartão novo certo volta amanhã, depois em 3 dias, depois cresce", () => {
    const first = scheduleFlashcard(NEW_FLASHCARD_STATE, "GOOD", now);
    expect(first.intervalDays).toBe(1);
    const second = scheduleFlashcard(first, "GOOD", now);
    expect(second.intervalDays).toBe(3);
    const third = scheduleFlashcard(second, "GOOD", now);
    expect(third.intervalDays).toBe(8);
  });

  it("errar volta em 10 minutos e conta um lapso se já sabia", () => {
    const known = scheduleFlashcard(NEW_FLASHCARD_STATE, "GOOD", now);
    const missed = scheduleFlashcard(known, "AGAIN", now);
    expect(missed.dueAt.getTime() - now.getTime()).toBe(10 * 60 * 1000);
    expect(missed.lapses).toBe(1);
    expect(missed.reps).toBe(0);
  });

  it("fácil vai mais longe que bom", () => {
    const good = scheduleFlashcard(NEW_FLASHCARD_STATE, "GOOD", now);
    const easy = scheduleFlashcard(NEW_FLASHCARD_STATE, "EASY", now);
    expect(easy.intervalDays).toBeGreaterThan(good.intervalDays);
  });

  it("a facilidade nunca cai abaixo de 1,3", () => {
    let state = { ...NEW_FLASHCARD_STATE };
    for (let i = 0; i < 20; i++) state = scheduleFlashcard(state, "AGAIN", now);
    expect(state.ease).toBe(130);
  });
});
