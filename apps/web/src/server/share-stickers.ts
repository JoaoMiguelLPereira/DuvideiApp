import {
  addDays,
  computeStreak,
  dayKey,
  groupSecondsByDay,
} from "@respondeaki/core";
import { prisma } from "@respondeaki/db";

import { HttpError } from "@/lib/api-route";
import { shortInstitution } from "@/server/affinity";
import { isPremium } from "@/server/premium";

/** Dados extras das etiquetas de compartilhar, todos em volta do dia da sessão. */
export type StickerStats = {
  premium: boolean;
  /** hora em que a sessão começou, "HH:mm" no fuso da pessoa */
  startTime: string;
  startHour: number;
  /** dia da semana e data curtos do dia da sessão */
  weekday: string;
  shortDate: string;
  institution: string | null;
  /** matérias estudadas no dia da sessão, da que teve mais tempo para a de menos */
  daySubjects: Array<{ subject: string; seconds: number }>;
  daySeconds: number;
  daySessions: number;
  /** 7 dias terminando no dia da sessão, do mais antigo para ele */
  week: Array<{ date: string; seconds: number }>;
  weekSeconds: number;
  /** dias seguidos de estudo até o dia da sessão */
  streak: number;
  /** próxima prova da agenda a partir de hoje; null se não houver */
  nextExam: {
    title: string;
    subject: string | null;
    daysLeft: number;
    /** horas desta matéria nos últimos 7 dias e meta semanal, em segundos */
    studiedSeconds: number;
    goalSeconds: number | null;
  } | null;
};

const WEEKDAYS = [
  "domingo",
  "segunda",
  "terça",
  "quarta",
  "quinta",
  "sexta",
  "sábado",
];

function hourMinute(
  date: Date,
  timeZone: string,
): { text: string; hour: number } {
  const parts = new Intl.DateTimeFormat("pt-BR", {
    timeZone,
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).formatToParts(date);
  const hour = parts.find((part) => part.type === "hour")?.value ?? "00";
  const minute = parts.find((part) => part.type === "minute")?.value ?? "00";
  return { text: `${hour}:${minute}`, hour: Number(hour) };
}

/** Só quem publicou vê: os números saem da conta da própria pessoa. */
export async function getStickerStats(
  postId: string,
  userId: string,
): Promise<StickerStats> {
  const post = await prisma.feedPost.findUnique({
    where: { id: postId },
    select: { authorId: true, session: { select: { startedAt: true } } },
  });
  if (!post || post.authorId !== userId || !post.session) {
    throw new HttpError("Publicação não encontrada.", 404);
  }
  return buildStickerStats(userId, post.session.startedAt);
}

/**
 * As mesmas etiquetas para uma sessão que não foi para o feed: dá para
 * compartilhar no story sem publicar no site.
 */
export async function getSessionStickerStats(
  sessionId: string,
  userId: string,
): Promise<StickerStats> {
  const session = await prisma.studySession.findFirst({
    where: { id: sessionId, userId, status: "DONE" },
    select: { startedAt: true },
  });
  if (!session) throw new HttpError("Sessão não encontrada.", 404);
  return buildStickerStats(userId, session.startedAt);
}

async function buildStickerStats(
  userId: string,
  startedAt: Date,
): Promise<StickerStats> {
  const owner = await prisma.user.findUnique({
    where: { id: userId },
    select: {
      timezone: true,
      institution: { select: { slug: true, name: true } },
    },
  });

  const timeZone = owner?.timezone || "America/Sao_Paulo";
  const sessionDay = dayKey(startedAt, timeZone);
  // folga de um dia nas pontas por causa do fuso; a conta usa o dia local
  const from = new Date(`${addDays(sessionDay, -60)}T00:00:00Z`);
  const to = new Date(`${addDays(sessionDay, 2)}T00:00:00Z`);

  const [sessions, premium, exam] = await Promise.all([
    prisma.studySession.findMany({
      where: { userId, status: "DONE", startedAt: { gte: from, lt: to } },
      select: {
        startedAt: true,
        durationSeconds: true,
        subjectId: true,
        subject: { select: { name: true } },
      },
    }),
    isPremium(userId),
    prisma.agendaItem.findFirst({
      where: {
        userId,
        kind: "PROVA",
        doneAt: null,
        date: { gte: new Date(`${dayKey(new Date(), timeZone)}T00:00:00Z`) },
      },
      orderBy: { date: "asc" },
      select: {
        title: true,
        date: true,
        subjectId: true,
        subject: { select: { name: true } },
      },
    }),
  ]);

  const upToDay = sessions.filter(
    (session) => dayKey(session.startedAt, timeZone) <= sessionDay,
  );
  const byDay = groupSecondsByDay(upToDay, timeZone);

  const sameDay = upToDay.filter(
    (session) => dayKey(session.startedAt, timeZone) === sessionDay,
  );
  const subjects = new Map<string, number>();
  for (const session of sameDay) {
    const name = session.subject?.name ?? "Estudo livre";
    subjects.set(
      name,
      (subjects.get(name) ?? 0) + (session.durationSeconds ?? 0),
    );
  }
  const daySubjects = [...subjects]
    .map(([subject, seconds]) => ({ subject, seconds }))
    .filter((item) => item.seconds > 0)
    .sort((a, b) => b.seconds - a.seconds);

  const week = Array.from({ length: 7 }, (_, index) => {
    const date = addDays(sessionDay, index - 6);
    return { date, seconds: byDay.get(date) ?? 0 };
  });

  let nextExam: StickerStats["nextExam"] = null;
  if (exam) {
    const today = dayKey(new Date(), timeZone);
    const examDay = exam.date.toISOString().slice(0, 10);
    const daysLeft = Math.round(
      (Date.parse(`${examDay}T00:00:00Z`) - Date.parse(`${today}T00:00:00Z`)) /
        86_400_000,
    );
    const weekStart = addDays(today, -6);
    const studiedSeconds = sessions
      .filter((session) => {
        const key = dayKey(session.startedAt, timeZone);
        return (
          key >= weekStart &&
          key <= today &&
          (exam.subjectId ? session.subjectId === exam.subjectId : true)
        );
      })
      .reduce((total, session) => total + (session.durationSeconds ?? 0), 0);
    const goal = await prisma.studyGoal.findFirst({
      where: { userId, subjectId: exam.subjectId ?? null },
      select: { weeklyMinutes: true },
    });
    nextExam = {
      title: exam.title,
      subject: exam.subject?.name ?? null,
      daysLeft,
      studiedSeconds,
      goalSeconds: goal ? goal.weeklyMinutes * 60 : null,
    };
  }

  const start = hourMinute(startedAt, timeZone);
  const [year, month, day] = sessionDay.split("-").map(Number);
  const localDate = new Date(Date.UTC(year, month - 1, day));
  const institution = owner?.institution ?? null;

  return {
    premium,
    startTime: start.text,
    startHour: start.hour,
    weekday: WEEKDAYS[localDate.getUTCDay()] ?? "",
    shortDate: new Intl.DateTimeFormat("pt-BR", {
      timeZone: "UTC",
      day: "numeric",
      month: "short",
    }).format(localDate),
    institution: institution
      ? shortInstitution(institution.slug, institution.name)
      : null,
    daySubjects,
    daySeconds: daySubjects.reduce((total, item) => total + item.seconds, 0),
    daySessions: sameDay.length,
    week,
    weekSeconds: week.reduce((total, item) => total + item.seconds, 0),
    streak: computeStreak(byDay.keys(), sessionDay),
    nextExam,
  };
}
