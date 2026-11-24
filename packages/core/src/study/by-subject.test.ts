import { describe, expect, it } from "vitest";

import { OTHER_SUBJECTS_KEY, studyBySubject } from "./by-subject";

const now = new Date("2026-11-24T15:00:00Z"); // terça, 12h em São Paulo
const at = (iso: string, minutes: number, subjectName: string | null) => ({
  startedAt: new Date(iso),
  durationSeconds: minutes * 60,
  subjectName,
});

describe("studyBySubject", () => {
  it("separa por dia e por matéria, com hoje no fim", () => {
    const { series, days } = studyBySubject(
      [
        at("2026-11-24T13:00:00Z", 60, "Cálculo 3"),
        at("2026-11-24T14:00:00Z", 30, "Física 2"),
        at("2026-11-22T14:00:00Z", 45, "Cálculo 3"),
      ],
      { now },
    );

    expect(days).toHaveLength(7);
    expect(days[6]).toEqual({
      date: "2026-11-24",
      total: 5400,
      parts: [
        { key: "calculo-3", seconds: 3600 },
        { key: "fisica-2", seconds: 1800 },
      ],
    });
    expect(days[4]?.total).toBe(2700);
    expect(days[5]).toEqual({ date: "2026-11-23", total: 0, parts: [] });
    expect(series.map((item) => item.seconds)).toEqual([6300, 1800]);
  });

  it("usa o dia no fuso do usuário", () => {
    // 1h UTC de terça ainda é segunda à noite em São Paulo
    const { days } = studyBySubject(
      [at("2026-11-24T01:00:00Z", 10, "Cálculo 3")],
      { now },
    );
    expect(days[5]?.total).toBe(600);
    expect(days[6]?.total).toBe(0);
  });

  it("junta nomes iguais e chama de Estudo livre o que não tem matéria", () => {
    const { series } = studyBySubject(
      [
        at("2026-11-24T12:00:00Z", 10, "Cálculo I"),
        at("2026-11-24T13:00:00Z", 10, "calculo i"),
        at("2026-11-24T14:00:00Z", 5, null),
      ],
      { now },
    );
    expect(series.map((item) => [item.name, item.seconds])).toEqual([
      ["Cálculo I", 1200],
      ["Estudo livre", 300],
    ]);
  });

  it("mantém a ordem das séries quando uma matéria passa na frente", () => {
    const first = at("2026-11-23T12:00:00Z", 60, "A1");
    const second = at("2026-11-24T12:00:00Z", 30, "B2");
    const more = at("2026-11-24T13:00:00Z", 300, "B2");
    const names = (list: (typeof first)[]) =>
      studyBySubject(list, { now }).series.map((item) => item.name);

    expect(names([first, second])).toEqual(["A1", "B2"]);
    expect(names([more, second, first])).toEqual(["A1", "B2"]);
  });

  it("agrupa o excedente em Outras sem perder tempo", () => {
    const sessions = ["A", "B", "C", "D"].map((name, index) =>
      at("2026-11-24T12:00:00Z", 40 - index * 10, name),
    );
    const { series, days } = studyBySubject(sessions, { now, maxSeries: 2 });

    expect(series.map((item) => item.name)).toEqual(["A", "B", "Outras"]);
    expect(days[6]?.parts[2]).toEqual({
      key: OTHER_SUBJECTS_KEY,
      seconds: 30 * 60,
    });
    expect(days[6]?.total).toBe(100 * 60);
  });

  it("ignora sessões fora da janela ou sem duração", () => {
    const { series } = studyBySubject(
      [
        at("2026-11-10T12:00:00Z", 60, "Antiga"),
        at("2026-11-24T12:00:00Z", 0, "Vazia"),
      ],
      { now },
    );
    expect(series).toEqual([]);
  });
});
