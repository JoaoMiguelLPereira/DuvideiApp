import { describe, expect, it } from "vitest";

import {
  addMonths,
  createAgendaItemSchema,
  daysBetween,
  monthWeeks,
  relativeDay,
  updateAgendaItemSchema,
} from "./agenda";

const valid = { kind: "PROVA", title: "P1 de Cálculo 3", date: "2026-12-10" };

describe("createAgendaItemSchema", () => {
  it("aceita o mínimo e o completo", () => {
    expect(createAgendaItemSchema.safeParse(valid).success).toBe(true);
    expect(
      createAgendaItemSchema.safeParse({
        ...valid,
        time: "08:30",
        subjectId: "abc",
        notes: "Sala 201",
      }).success,
    ).toBe(true);
  });

  it.each([
    { date: "2026-02-30" },
    { date: "2026-13-01" },
    { date: "10/12/2026" },
    { time: "24:00" },
    { time: "8:30" },
    { title: " " },
    { kind: "FESTA" },
  ])("rejeita %j", (change) => {
    expect(createAgendaItemSchema.safeParse({ ...valid, ...change }).success).toBe(
      false,
    );
  });

  it("aceita 29 de fevereiro só em ano bissexto", () => {
    const parse = (date: string) =>
      createAgendaItemSchema.safeParse({ ...valid, date }).success;
    expect(parse("2028-02-29")).toBe(true);
    expect(parse("2027-02-29")).toBe(false);
  });
});

describe("updateAgendaItemSchema", () => {
  it("aceita mudar só um campo", () => {
    expect(updateAgendaItemSchema.parse({ done: true })).toEqual({ done: true });
  });
});

describe("relativeDay", () => {
  it("descreve a distância até o dia", () => {
    const today = "2026-11-24";
    expect(relativeDay(today, "2026-11-24")).toBe("hoje");
    expect(relativeDay(today, "2026-11-25")).toBe("amanhã");
    expect(relativeDay(today, "2026-12-01")).toBe("em 7 dias");
    expect(relativeDay(today, "2026-11-23")).toBe("ontem");
    expect(relativeDay(today, "2026-11-20")).toBe("há 4 dias");
    expect(daysBetween("2026-12-31", "2027-01-01")).toBe(1);
  });
});

describe("monthWeeks", () => {
  it("cobre o mês inteiro em semanas de domingo a sábado", () => {
    const weeks = monthWeeks("2026-11"); // 1º de novembro de 2026 é domingo
    expect(weeks).toHaveLength(5);
    expect(weeks[0]?.[0]).toBe("2026-11-01");
    expect(weeks[4]?.[6]).toBe("2026-12-05");
  });

  it("funciona na virada do ano", () => {
    const weeks = monthWeeks("2026-12");
    expect(weeks[0]?.[0]).toBe("2026-11-29");
    expect(weeks.at(-1)?.[6]).toBe("2027-01-02");
    expect(addMonths("2026-12", 1)).toBe("2027-01");
    expect(addMonths("2026-01", -1)).toBe("2025-12");
  });
});
