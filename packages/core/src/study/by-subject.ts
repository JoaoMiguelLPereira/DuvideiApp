import { slugifySubject } from "../schemas/subject";

import { addDays, dayKey, DEFAULT_TIME_ZONE } from "./stats";

export type SubjectSession = {
  startedAt: Date;
  durationSeconds?: number | null;
  subjectName?: string | null;
};

export type SubjectSeries = { key: string; name: string; seconds: number };

export type SubjectDay = {
  date: string;
  total: number;
  /** Só as matérias estudadas no dia, na ordem das séries. */
  parts: { key: string; seconds: number }[];
};

export const OTHER_SUBJECTS_KEY = "__other__";
const FREE_KEY = "__free__";

/**
 * Tempo de estudo por dia e por matéria nos últimos dias, do mais antigo para
 * hoje. Matérias de mesmo nome (em cursos diferentes) contam juntas; além de
 * `maxSeries`, as menos estudadas viram "Outras".
 *
 * A ordem das séries é a da primeira sessão de cada matéria, e não a do tempo:
 * assim a cor de uma matéria não muda quando outra passa na frente.
 */
export function studyBySubject(
  sessions: SubjectSession[],
  options: {
    now?: Date;
    timeZone?: string;
    days?: number;
    maxSeries?: number;
  } = {},
): { series: SubjectSeries[]; days: SubjectDay[] } {
  const timeZone = options.timeZone ?? DEFAULT_TIME_ZONE;
  const daysCount = options.days ?? 7;
  const maxSeries = options.maxSeries ?? 5;
  const today = dayKey(options.now ?? new Date(), timeZone);
  const dates = Array.from({ length: daysCount }, (_, index) =>
    addDays(today, index - (daysCount - 1)),
  );

  const byDay = new Map(dates.map((date) => [date, new Map<string, number>()]));
  const totals = new Map<string, SubjectSeries>();
  const firstSeen = new Map<string, number>();

  for (const session of sessions) {
    const name = session.subjectName?.trim();
    const key = name ? slugifySubject(name) || name : FREE_KEY;
    const time = session.startedAt.getTime();
    firstSeen.set(key, Math.min(firstSeen.get(key) ?? time, time));

    const seconds = session.durationSeconds ?? 0;
    const day = byDay.get(dayKey(session.startedAt, timeZone));
    if (!day || seconds <= 0) continue;

    day.set(key, (day.get(key) ?? 0) + seconds);
    const entry = totals.get(key) ?? {
      key,
      name: name ?? "Estudo livre",
      seconds: 0,
    };
    entry.seconds += seconds;
    totals.set(key, entry);
  }

  const ranked = [...totals.values()].sort((a, b) => b.seconds - a.seconds);
  const series = ranked
    .slice(0, maxSeries)
    .sort((a, b) => (firstSeen.get(a.key) ?? 0) - (firstSeen.get(b.key) ?? 0));

  const rest = ranked.slice(maxSeries);
  if (rest.length > 0) {
    series.push({
      key: OTHER_SUBJECTS_KEY,
      name: "Outras",
      seconds: rest.reduce((total, item) => total + item.seconds, 0),
    });
  }

  const shown = new Set(series.map((item) => item.key));

  return {
    series,
    days: dates.map((date) => {
      const merged = new Map<string, number>();
      for (const [key, seconds] of byDay.get(date) ?? []) {
        const target = shown.has(key) ? key : OTHER_SUBJECTS_KEY;
        merged.set(target, (merged.get(target) ?? 0) + seconds);
      }
      const parts = series.flatMap((item) => {
        const seconds = merged.get(item.key);
        return seconds ? [{ key: item.key, seconds }] : [];
      });
      return {
        date,
        total: parts.reduce((total, part) => total + part.seconds, 0),
        parts,
      };
    }),
  };
}
