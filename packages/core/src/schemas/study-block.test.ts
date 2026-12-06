import { describe, expect, it } from "vitest";

import { minutesOf, slotsOverlap } from "./class-slot";
import { buildStudyPlan } from "./study-block";

const base = { weeklyHours: 6, weekdays: [1, 2, 3], from: "14:00", to: "20:00", blockMinutes: 60 as const };

describe("buildStudyPlan", () => {
  it("divide as horas entre as matérias e espalha pelos dias", () => {
    const plan = buildStudyPlan(base, [{ id: "a", weight: 1 }, { id: "b", weight: 1 }], []);
    expect(plan).toHaveLength(6);
    expect(plan.filter((block) => block.subjectId === "a")).toHaveLength(3);
    expect(new Set(plan.map((block) => block.weekday))).toEqual(new Set([1, 2, 3]));
  });

  it("dá mais blocos para a matéria com mais peso", () => {
    const plan = buildStudyPlan(base, [{ id: "a", weight: 3 }, { id: "b", weight: 1 }], []);
    expect(plan.filter((block) => block.subjectId === "a").length).toBeGreaterThan(
      plan.filter((block) => block.subjectId === "b").length,
    );
  });

  it("não bate com aulas nem com outros blocos e respeita a janela", () => {
    const busy = [{ weekday: 1, startTime: "14:00", endTime: "18:00" }];
    const plan = buildStudyPlan({ ...base, weeklyHours: 12 }, [{ id: "a", weight: 1 }], busy);
    for (const block of plan) {
      expect(busy.some((item) => slotsOverlap(item, block))).toBe(false);
      expect(minutesOf(block.startTime)).toBeGreaterThanOrEqual(minutesOf("14:00"));
      expect(minutesOf(block.endTime)).toBeLessThanOrEqual(minutesOf("20:00"));
    }
    for (const [i, a] of plan.entries()) {
      for (const b of plan.slice(i + 1)) expect(slotsOverlap(a, b)).toBe(false);
    }
  });

  it("para quando não cabe mais nada", () => {
    const plan = buildStudyPlan({ ...base, weeklyHours: 60, weekdays: [1], from: "18:00", to: "20:00" }, [{ id: "a", weight: 1 }], []);
    expect(plan.length).toBe(1);
  });
});
