export const DEFAULT_TIME_ZONE = "America/Sao_Paulo";

export type StudySessionLike = {
  startedAt: Date;
  durationSeconds?: number | null;
  subjectId?: string | null;
};

export type StudySummary = {
  totalSeconds: number;
  todaySeconds: number;
  weekSeconds: number;
  streak: number;
  /** maior sequência de dias seguidos já feita */
  bestStreak: number;
  sessionsCount: number;
  /** últimos N dias (padrão 7), do mais antigo para hoje */
  days: Array<{ date: string; seconds: number }>;
};

/** Data no formato YYYY-MM-DD considerando o fuso do usuário. */
export function dayKey(date: Date, timeZone: string = DEFAULT_TIME_ZONE): string {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(date);
}

/** Soma (ou subtrai) dias em uma data YYYY-MM-DD sem sofrer com horário de verão. */
export function addDays(isoDate: string, delta: number): string {
  const [year, month, day] = isoDate.split("-").map(Number);
  const date = new Date(Date.UTC(year, month - 1, day + delta));
  return date.toISOString().slice(0, 10);
}

/**
 * Dias consecutivos de estudo terminando hoje (ou ontem, se o usuário ainda
 * não estudou hoje — o streak não "quebra" antes do dia terminar).
 */
export function computeStreak(days: Iterable<string>, today: string): number {
  const studied = new Set(days);
  let cursor = studied.has(today) ? today : addDays(today, -1);
  let streak = 0;

  while (studied.has(cursor)) {
    streak += 1;
    cursor = addDays(cursor, -1);
  }

  return streak;
}

/** Maior sequência de dias seguidos (YYYY-MM-DD) já feita. */
export function computeBestStreak(days: Iterable<string>): number {
  const studied = new Set(days);
  let best = 0;
  for (const day of studied) {
    // só começa a contar no primeiro dia de cada sequência
    if (studied.has(addDays(day, -1))) continue;
    let length = 1;
    let cursor = addDays(day, 1);
    while (studied.has(cursor)) {
      length += 1;
      cursor = addDays(cursor, 1);
    }
    if (length > best) best = length;
  }
  return best;
}

function secondsOf(session: StudySessionLike): number {
  return session.durationSeconds ?? 0;
}

export function groupSecondsByDay(
  sessions: StudySessionLike[],
  timeZone: string = DEFAULT_TIME_ZONE,
): Map<string, number> {
  const byDay = new Map<string, number>();

  for (const session of sessions) {
    const key = dayKey(session.startedAt, timeZone);
    byDay.set(key, (byDay.get(key) ?? 0) + secondsOf(session));
  }

  return byDay;
}

export function summarizeStudy(
  sessions: StudySessionLike[],
  options: { now?: Date; timeZone?: string; days?: number } = {},
): StudySummary {
  const timeZone = options.timeZone ?? DEFAULT_TIME_ZONE;
  const now = options.now ?? new Date();
  const daysCount = options.days ?? 7;
  const today = dayKey(now, timeZone);
  const byDay = groupSecondsByDay(sessions, timeZone);

  const days = Array.from({ length: daysCount }, (_, index) => {
    const date = addDays(today, index - (daysCount - 1));
    return { date, seconds: byDay.get(date) ?? 0 };
  });

  // "semana" são sempre os últimos 7 dias, independente da janela exibida
  const weekSeconds = Array.from({ length: 7 }, (_, index) => {
    const date = addDays(today, index - 6);
    return byDay.get(date) ?? 0;
  }).reduce((total, value) => total + value, 0);

  return {
    totalSeconds: Array.from(byDay.values()).reduce((total, value) => total + value, 0),
    todaySeconds: byDay.get(today) ?? 0,
    weekSeconds,
    streak: computeStreak(byDay.keys(), today),
    bestStreak: computeBestStreak(byDay.keys()),
    sessionsCount: sessions.length,
    days,
  };
}

/** "45min", "1h 05min", "12h" */
export function formatDuration(seconds: number): string {
  const safe = Math.max(0, Math.floor(seconds));

  if (safe < 60) return `${safe}s`;

  const minutes = Math.floor(safe / 60);
  if (minutes < 60) return `${minutes}min`;

  const hours = Math.floor(minutes / 60);
  const rest = minutes % 60;
  return rest === 0 ? `${hours}h` : `${hours}h ${String(rest).padStart(2, "0")}min`;
}

/** "01:23:45" para o cronômetro */
export function formatClock(seconds: number): string {
  const safe = Math.max(0, Math.floor(seconds));
  const hours = Math.floor(safe / 3600);
  const minutes = Math.floor((safe % 3600) / 60);
  const rest = safe % 60;

  return [hours, minutes, rest].map((part) => String(part).padStart(2, "0")).join(":");
}

/** Segundos decorridos de uma sessão em andamento, já descontando as pausas. */
export function elapsedSeconds(
  session: { startedAt: Date; pausedSeconds: number; pausedAt?: Date | null; status: string },
  now: Date = new Date(),
): number {
  // pausada, o relógio para no instante da pausa. Arredonda uma vez só: duas
  // partes arredondadas à parte faziam o tempo pausado oscilar 1 segundo.
  const end =
    session.status === "PAUSED" && session.pausedAt
      ? Math.min(now.getTime(), session.pausedAt.getTime())
      : now.getTime();
  const ms = end - session.startedAt.getTime() - session.pausedSeconds * 1000;
  return Math.max(0, Math.floor(ms / 1000));
}

// ---------------------------------------------------------------------------
// Heatmap (estilo GitHub) e agregações para o perfil
// ---------------------------------------------------------------------------

export type HeatmapCell = { date: string; seconds: number } | null;

/** 0 = domingo … 6 = sábado, em UTC (a data YYYY-MM-DD não tem fuso). */
function getWeekday(isoDate: string): number {
  return new Date(`${isoDate}T00:00:00Z`).getUTCDay();
}

/**
 * Constrói uma grade semanal (colunas = semanas, linhas = dias da semana),
 * alinhada ao domingo, para desenhar o heatmap. Células `null` são espaços
 * vazios de alinhamento.
 */
export function buildHeatmapWeeks(
  sessions: StudySessionLike[],
  options: { now?: Date; timeZone?: string; weeks?: number } = {},
): HeatmapCell[][] {
  const timeZone = options.timeZone ?? DEFAULT_TIME_ZONE;
  const now = options.now ?? new Date();
  const weeks = options.weeks ?? 17;
  const today = dayKey(now, timeZone);
  const byDay = groupSecondsByDay(sessions, timeZone);

  const total = weeks * 7;
  const dates: string[] = [];
  for (let i = total - 1; i >= 0; i -= 1) dates.push(addDays(today, -i));

  const leading: HeatmapCell[] = Array.from(
    { length: getWeekday(dates[0]) },
    () => null,
  );

  const cells: HeatmapCell[] = [
    ...leading,
    ...dates.map((date) => ({ date, seconds: byDay.get(date) ?? 0 })),
  ];

  const result: HeatmapCell[][] = [];
  for (let i = 0; i < cells.length; i += 7) {
    const chunk = cells.slice(i, i + 7);
    while (chunk.length < 7) chunk.push(null);
    result.push(chunk);
  }

  return result;
}

export function topSubjectsByTime(
  sessions: StudySessionLike[],
  subjectNames: Record<string, string> = {},
): Array<{ subjectId: string; name: string; seconds: number }> {
  const bySubject = new Map<string, number>();

  for (const session of sessions) {
    if (!session.subjectId) continue;
    bySubject.set(
      session.subjectId,
      (bySubject.get(session.subjectId) ?? 0) + (session.durationSeconds ?? 0),
    );
  }

  return Array.from(bySubject.entries())
    .map(([subjectId, seconds]) => ({
      subjectId,
      name: subjectNames[subjectId] ?? subjectId,
      seconds,
    }))
    .sort((a, b) => b.seconds - a.seconds)
    .slice(0, 5);
}

/** "12,5 h" / "1,5 h" / "0 h" — para os destaques do perfil. */
export function formatHours(seconds: number): string {
  const hours = Math.max(0, seconds) / 3600;
  if (hours === 0) return "0 h";
  if (hours < 10) return `${hours.toFixed(1).replace(".", ",")} h`;
  return `${Math.round(hours)} h`;
}
