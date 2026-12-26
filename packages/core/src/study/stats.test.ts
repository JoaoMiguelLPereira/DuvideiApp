import { describe, expect, it } from "vitest";

import {
  addDays,
  buildHeatmapWeeks,
  computeBestStreak,
  computeStreak,
  dayKey,
  elapsedSeconds,
  formatClock,
  formatDuration,
  formatHours,
  summarizeStudy,
  topSubjectsByTime,
} from "./stats";

describe("formatDuration", () => {
  it("mostra segundos abaixo de um minuto", () => {
    expect(formatDuration(0)).toBe("0s");
    expect(formatDuration(45)).toBe("45s");
  });

  it("mostra minutos abaixo de uma hora", () => {
    expect(formatDuration(60)).toBe("1min");
    expect(formatDuration(59 * 60)).toBe("59min");
  });

  it("mostra horas com minutos completos", () => {
    expect(formatDuration(3600)).toBe("1h");
    expect(formatDuration(3600 + 5 * 60)).toBe("1h 05min");
    expect(formatDuration(2 * 3600 + 30 * 60)).toBe("2h 30min");
  });

  it("nunca retorna valor negativo", () => {
    expect(formatDuration(-100)).toBe("0s");
  });
});

describe("formatClock", () => {
  it("formata hh:mm:ss", () => {
    expect(formatClock(0)).toBe("00:00:00");
    expect(formatClock(61)).toBe("00:01:01");
    expect(formatClock(3725)).toBe("01:02:05");
  });
});

describe("dayKey", () => {
  it("respeita o fuso do usuário", () => {
    const instant = new Date("2026-01-01T02:30:00Z");
    expect(dayKey(instant, "America/Sao_Paulo")).toBe("2025-12-31");
    expect(dayKey(instant, "UTC")).toBe("2026-01-01");
  });
});

describe("addDays", () => {
  it("atravessa mês e ano", () => {
    expect(addDays("2026-03-01", -1)).toBe("2026-02-28");
    expect(addDays("2026-01-01", -1)).toBe("2025-12-31");
    expect(addDays("2024-02-28", 1)).toBe("2024-02-29");
  });
});

describe("computeStreak", () => {
  it("conta dias consecutivos até hoje", () => {
    expect(computeStreak(["2026-05-10", "2026-05-11", "2026-05-12"], "2026-05-12")).toBe(3);
  });

  it("não quebra o streak se hoje ainda não teve estudo", () => {
    expect(computeStreak(["2026-05-10", "2026-05-11"], "2026-05-12")).toBe(2);
  });

  it("para no primeiro dia sem estudo", () => {
    expect(
      computeStreak(["2026-05-12", "2026-05-11", "2026-05-09", "2026-05-08"], "2026-05-12"),
    ).toBe(2);
  });

  it("retorna zero sem sessões", () => {
    expect(computeStreak([], "2026-05-12")).toBe(0);
  });

  it("retorna zero quando o último estudo foi antes de ontem", () => {
    expect(computeStreak(["2026-05-01"], "2026-05-12")).toBe(0);
  });
});

describe("elapsedSeconds", () => {
  const now = new Date("2026-05-12T12:00:00Z");

  it("desconta pausas já registradas", () => {
    const session = {
      startedAt: new Date("2026-05-12T11:00:00Z"),
      pausedSeconds: 600,
      pausedAt: null,
      status: "RUNNING",
    };
    expect(elapsedSeconds(session, now)).toBe(3000);
  });

  it("congela o relógio enquanto está pausada", () => {
    const session = {
      startedAt: new Date("2026-05-12T11:00:00Z"),
      pausedSeconds: 600,
      pausedAt: new Date("2026-05-12T11:50:00Z"),
      status: "PAUSED",
    };
    expect(elapsedSeconds(session, now)).toBe(2400);
  });

  it("não oscila enquanto está pausada, com milissegundos quebrados", () => {
    const session = {
      startedAt: new Date("2026-05-12T11:00:00.632Z"),
      pausedSeconds: 0,
      pausedAt: new Date("2026-05-12T11:01:30.169Z"),
      status: "PAUSED",
    };
    const shown = new Set(
      Array.from({ length: 20 }, (_, index) =>
        elapsedSeconds(session, new Date(now.getTime() + index * 50)),
      ),
    );
    expect([...shown]).toEqual([89]);
  });
});

describe("summarizeStudy", () => {
  const now = new Date("2026-05-12T15:00:00Z");

  it("agrega hoje, semana, total e streak", () => {
    const sessions = [
      { startedAt: new Date("2026-05-12T12:00:00Z"), durationSeconds: 1800 },
      { startedAt: new Date("2026-05-11T12:00:00Z"), durationSeconds: 3600 },
      { startedAt: new Date("2026-04-01T12:00:00Z"), durationSeconds: 7200 },
    ];

    const summary = summarizeStudy(sessions, { now, timeZone: "America/Sao_Paulo" });

    expect(summary.todaySeconds).toBe(1800);
    expect(summary.weekSeconds).toBe(5400);
    expect(summary.totalSeconds).toBe(12_600);
    expect(summary.streak).toBe(2);
    expect(summary.sessionsCount).toBe(3);
    expect(summary.days).toHaveLength(7);
    expect(summary.days.at(-1)).toEqual({ date: "2026-05-12", seconds: 1800 });
  });

  it("ignora sessões sem duração no tempo mas mantém a contagem", () => {
    const summary = summarizeStudy(
      [{ startedAt: new Date("2026-05-12T12:00:00Z"), durationSeconds: null }],
      { now, timeZone: "America/Sao_Paulo" },
    );

    expect(summary.totalSeconds).toBe(0);
    expect(summary.sessionsCount).toBe(1);
  });

  it("retorna tudo zerado sem sessões", () => {
    const summary = summarizeStudy([], { now, timeZone: "America/Sao_Paulo" });

    expect(summary).toMatchObject({
      totalSeconds: 0,
      todaySeconds: 0,
      weekSeconds: 0,
      streak: 0,
      bestStreak: 0,
      sessionsCount: 0,
    });
    expect(summary.days).toHaveLength(7);
  });

  it("aceita uma janela maior que 7 dias", () => {
    const summary = summarizeStudy([], {
      now,
      timeZone: "America/Sao_Paulo",
      days: 30,
    });

    expect(summary.days).toHaveLength(30);
    expect(summary.days.at(-1)?.date).toBe("2026-05-12");
  });
});

describe("buildHeatmapWeeks", () => {
  const now = new Date("2026-05-12T15:00:00Z");
  const timeZone = "America/Sao_Paulo";
  const sessions = [
    { startedAt: new Date("2026-05-12T12:00:00Z"), durationSeconds: 1800 },
    { startedAt: new Date("2026-04-01T12:00:00Z"), durationSeconds: 3600 },
  ];

  it("gera semanas de 7 células com hoje na última posição", () => {
    const weeks = buildHeatmapWeeks(sessions, { now, timeZone, weeks: 4 });

    expect(weeks.length).toBeGreaterThanOrEqual(4);
    expect(weeks.every((week) => week.length === 7)).toBe(true);

    const flattened = weeks.flat();
    const nonNull = flattened.filter((cell) => cell !== null);
    expect(nonNull).toHaveLength(4 * 7);

    const today = nonNull[nonNull.length - 1];
    expect(today?.date).toBe("2026-05-12");
    expect(today?.seconds).toBe(1800);
  });

  it("mantém células não nulas contíguas", () => {
    const weeks = buildHeatmapWeeks(sessions, { now, timeZone, weeks: 3 });
    const flattened = weeks.flat();
    const nonNullIndexes = flattened
      .map((cell, index) => (cell !== null ? index : -1))
      .filter((index) => index >= 0);

    for (let i = 1; i < nonNullIndexes.length; i += 1) {
      expect(nonNullIndexes[i]).toBe(nonNullIndexes[i - 1] + 1);
    }
  });
});

describe("topSubjectsByTime", () => {
  it("agrupa, ordena e nomeia as matérias", () => {
    const sessions = [
      { startedAt: new Date(), durationSeconds: 1000, subjectId: "a" },
      { startedAt: new Date(), durationSeconds: 5000, subjectId: "b" },
      { startedAt: new Date(), durationSeconds: 2000, subjectId: "a" },
      { startedAt: new Date(), durationSeconds: 100, subjectId: null },
    ];

    const top = topSubjectsByTime(sessions, { a: "Cálculo", b: "Física" });

    expect(top[0]).toEqual({ subjectId: "b", name: "Física", seconds: 5000 });
    expect(top[1]).toEqual({ subjectId: "a", name: "Cálculo", seconds: 3000 });
    expect(top).toHaveLength(2);
  });
});

describe("formatHours", () => {
  it("formata horas", () => {
    expect(formatHours(0)).toBe("0 h");
    expect(formatHours(3600)).toBe("1,0 h");
    expect(formatHours(5400)).toBe("1,5 h");
    expect(formatHours(12 * 3600)).toBe("12 h");
  });
});

describe("computeBestStreak", () => {
  it("acha a maior sequência, mesmo que já tenha acabado", () => {
    expect(
      computeBestStreak([
        "2026-12-01",
        "2026-12-02",
        "2026-12-03",
        "2026-12-10",
        "2026-12-11",
      ]),
    ).toBe(3);
  });

  it("atravessa a virada do mês", () => {
    expect(computeBestStreak(["2026-11-30", "2026-12-01"])).toBe(2);
  });

  it("é zero sem estudo", () => {
    expect(computeBestStreak([])).toBe(0);
  });
});

