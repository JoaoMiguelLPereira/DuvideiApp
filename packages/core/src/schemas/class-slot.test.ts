import { describe, expect, it } from "vitest";

import {
  createClassSlotsSchema,
  gridHours,
  minutesOf,
  slotsOverlap,
  updateClassSlotSchema,
} from "./class-slot";

const valid = {
  subjectId: "a",
  term: "2026.2",
  weekdays: [1, 3],
  startTime: "08:00",
  endTime: "10:00",
};

describe("createClassSlotsSchema", () => {
  it("aceita vários dias e tira os repetidos", () => {
    expect(
      createClassSlotsSchema.parse({ ...valid, weekdays: [1, 3, 1] }).weekdays,
    ).toEqual([1, 3]);
  });

  it.each([
    { weekdays: [] },
    { weekdays: [7] },
    { endTime: "08:00" },
    { endTime: "07:30" },
    { startTime: "8:00" },
    { term: "2026" },
    { room: "x".repeat(41) },
  ])("rejeita %j", (change) => {
    expect(createClassSlotsSchema.safeParse({ ...valid, ...change }).success).toBe(
      false,
    );
  });
});

describe("updateClassSlotSchema", () => {
  it("exige terminar depois de começar", () => {
    const slot = { subjectId: "a", weekday: 2, startTime: "10:00" };
    expect(
      updateClassSlotSchema.safeParse({ ...slot, endTime: "12:00" }).success,
    ).toBe(true);
    expect(
      updateClassSlotSchema.safeParse({ ...slot, endTime: "09:00" }).success,
    ).toBe(false);
  });
});

describe("slotsOverlap", () => {
  const slot = (weekday: number, startTime: string, endTime: string) => ({
    weekday,
    startTime,
    endTime,
  });

  it("detecta cruzamento só no mesmo dia", () => {
    const base = slot(1, "08:00", "10:00");
    expect(slotsOverlap(base, slot(1, "09:00", "11:00"))).toBe(true);
    expect(slotsOverlap(base, slot(1, "08:30", "09:00"))).toBe(true);
    expect(slotsOverlap(base, slot(2, "09:00", "11:00"))).toBe(false);
  });

  it("aulas seguidas não se cruzam", () => {
    expect(
      slotsOverlap(slot(1, "08:00", "10:00"), slot(1, "10:00", "12:00")),
    ).toBe(false);
  });
});

describe("gridHours", () => {
  it("vai de 7h a 18h e cresce quando precisa", () => {
    expect(gridHours([])).toEqual({ from: 7, to: 18 });
    expect(
      gridHours([
        { startTime: "06:30", endTime: "07:30" },
        { startTime: "20:00", endTime: "22:10" },
      ]),
    ).toEqual({ from: 6, to: 23 });
    expect(minutesOf("22:10")).toBe(1330);
  });
});
