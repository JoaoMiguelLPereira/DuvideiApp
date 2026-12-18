import { cache } from "react";

import {
  buildHeatmapWeeks,
  studyBySubject,
  summarizeStudy,
  topSubjectsByTime,
  type CreateStudySessionInput,
  type GoalInput,
  type HeatmapCell,
  type StudySessionActionInput,
  type StudySummary,
} from "@respondeaki/core";
import { prisma, type StudySession } from "@respondeaki/db";

import { getAvatarUrl } from "@/server/avatars";
import { premiumActive } from "@/server/premium";
import {
  listPublicDocuments,
  type DocumentWithRelations,
} from "@/server/documents";

export class StudyError extends Error {
  constructor(
    message: string,
    readonly status = 400,
  ) {
    super(message);
    this.name = "StudyError";
  }
}

/** 8h é o teto: sessões esquecidas abertas não podem virar horas fantasmas. */
const STALE_SESSION_MS = 8 * 60 * 60 * 1000;

export type StudyOverview = {
  active: StudySession | null;
  recent: Array<
    StudySession & {
      subject: { name: string } | null;
      feedPost: { id: string; photo: { width: number } | null } | null;
    }
  >;
  summary: StudySummary;
  bySubject: ReturnType<typeof studyBySubject>;
};

/** Fecha sessões que ficaram abertas por mais de 8h. */
export async function closeStaleSessions(userId: string): Promise<number> {
  const cutoff = new Date(Date.now() - STALE_SESSION_MS);

  const stale = await prisma.studySession.findMany({
    where: {
      userId,
      status: { in: ["RUNNING", "PAUSED"] },
      startedAt: { lt: cutoff },
    },
    select: {
      id: true,
      startedAt: true,
      pausedSeconds: true,
    },
  });

  await finalizeStale(stale);

  return stale.length;
}

/** Versão global — usada pelo endpoint de cron. */
export async function closeAllStaleSessions(): Promise<number> {
  const cutoff = new Date(Date.now() - STALE_SESSION_MS);

  const stale = await prisma.studySession.findMany({
    where: {
      status: { in: ["RUNNING", "PAUSED"] },
      startedAt: { lt: cutoff },
    },
    select: {
      id: true,
      startedAt: true,
      pausedSeconds: true,
    },
  });

  await finalizeStale(stale);

  return stale.length;
}

async function finalizeStale(
  sessions: Array<{ id: string; startedAt: Date; pausedSeconds: number }>,
): Promise<void> {
  for (const session of sessions) {
    const end = new Date(session.startedAt.getTime() + STALE_SESSION_MS);
    const duration = Math.max(
      0,
      Math.floor((end.getTime() - session.startedAt.getTime()) / 1000) -
        session.pausedSeconds,
    );

    await prisma.studySession.update({
      where: { id: session.id },
      data: {
        status: "ABANDONED",
        endedAt: end,
        pausedAt: null,
        durationSeconds: duration,
      },
    });
  }
}

export async function getActiveSession(
  userId: string,
): Promise<StudySession | null> {
  return prisma.studySession.findFirst({
    where: { userId, status: { in: ["RUNNING", "PAUSED"] } },
    orderBy: { startedAt: "desc" },
  });
}

/** O que o cronômetro flutuante precisa; sessão vencida não aparece. */
export async function getActiveTimer(userId: string) {
  const active = await prisma.studySession.findFirst({
    where: {
      userId,
      status: { in: ["RUNNING", "PAUSED"] },
      startedAt: { gte: new Date(Date.now() - STALE_SESSION_MS) },
    },
    orderBy: { startedAt: "desc" },
    select: {
      id: true,
      status: true,
      mode: true,
      startedAt: true,
      pausedSeconds: true,
      pausedAt: true,
      subjectId: true,
      subject: { select: { name: true } },
    },
  });
  if (!active) return null;

  const { subject, ...session } = active;
  return {
    subjectName: subject?.name ?? null,
    session: {
      ...session,
      status: session.status === "PAUSED" ? ("PAUSED" as const) : ("RUNNING" as const),
      startedAt: session.startedAt.toISOString(),
      pausedAt: session.pausedAt?.toISOString() ?? null,
    },
  };
}

/**
 * Sessão ativa, fechando antes as que passaram de 8h. Só gasta as consultas de
 * fechamento quando a ativa está mesmo vencida — o caso raro.
 */
async function getFreshActiveSession(
  userId: string,
): Promise<StudySession | null> {
  const active = await getActiveSession(userId);
  if (!active || active.startedAt.getTime() >= Date.now() - STALE_SESSION_MS) {
    return active;
  }

  await closeStaleSessions(userId);
  return getActiveSession(userId);
}

export async function startStudySession(
  userId: string,
  input: CreateStudySessionInput,
): Promise<StudySession> {
  const [active, subject] = await Promise.all([
    getFreshActiveSession(userId),
    input.subjectId
      ? prisma.subject.findUnique({
          where: { id: input.subjectId },
          select: { id: true },
        })
      : null,
  ]);

  if (active) {
    throw new StudyError("Você já tem uma sessão em andamento.", 409);
  }
  if (input.subjectId && !subject) {
    throw new StudyError("Matéria inválida.", 404);
  }

  return prisma.studySession.create({
    data: {
      userId,
      subjectId: input.subjectId ?? null,
      mode: input.mode,
      visibility: input.visibility,
      note: input.note ?? null,
      status: "RUNNING",
      startedAt: new Date(),
    },
  });
}

export async function applyStudySessionAction(
  userId: string,
  sessionId: string,
  input: StudySessionActionInput,
): Promise<StudySession> {
  const session = await prisma.studySession.findFirst({
    where: { id: sessionId, userId },
  });

  if (!session) throw new StudyError("Sessão não encontrada.", 404);

  const now = new Date();

  if (input.action === "note") {
    return prisma.studySession.update({
      where: { id: session.id },
      // texto vazio apaga a anotação
      data: { note: input.note || null },
    });
  }

  if (session.status === "DONE" || session.status === "ABANDONED") {
    throw new StudyError("Esta sessão já foi encerrada.", 409);
  }

  if (input.action === "pause") {
    if (session.status !== "RUNNING") {
      throw new StudyError("A sessão não está em andamento.", 409);
    }
    return prisma.studySession.update({
      where: { id: session.id },
      data: { status: "PAUSED", pausedAt: now },
    });
  }

  if (input.action === "resume") {
    if (session.status !== "PAUSED") {
      throw new StudyError("A sessão não está pausada.", 409);
    }
    const pausedExtra = session.pausedAt
      ? Math.floor((now.getTime() - session.pausedAt.getTime()) / 1000)
      : 0;

    return prisma.studySession.update({
      where: { id: session.id },
      data: {
        status: "RUNNING",
        pausedSeconds: session.pausedSeconds + pausedExtra,
        pausedAt: null,
      },
    });
  }

  // finish
  const pausedExtra =
    session.status === "PAUSED" && session.pausedAt
      ? Math.floor((now.getTime() - session.pausedAt.getTime()) / 1000)
      : 0;

  const totalSeconds = Math.floor(
    (now.getTime() - session.startedAt.getTime()) / 1000,
  );
  const durationSeconds = Math.max(
    0,
    totalSeconds - session.pausedSeconds - pausedExtra,
  );

  return prisma.studySession.update({
    where: { id: session.id },
    data: {
      status: "DONE",
      endedAt: now,
      pausedAt: null,
      pausedSeconds: session.pausedSeconds + pausedExtra,
      durationSeconds,
      ...(input.note !== undefined ? { note: input.note } : {}),
    },
  });
}

export async function getStudyOverview(
  userId: string,
  timeZone = "America/Sao_Paulo",
): Promise<StudyOverview> {
  const since = new Date(Date.now() - 90 * 24 * 60 * 60 * 1000);

  const [active, sessions, recent] = await Promise.all([
    getFreshActiveSession(userId),
    prisma.studySession.findMany({
      where: {
        userId,
        status: "DONE",
        startedAt: { gte: since },
      },
      select: {
        startedAt: true,
        durationSeconds: true,
        subjectId: true,
        subject: { select: { name: true } },
      },
      orderBy: { startedAt: "desc" },
    }),
    prisma.studySession.findMany({
      where: { userId, status: { in: ["DONE", "ABANDONED"] } },
      orderBy: { startedAt: "desc" },
      take: 6,
      include: {
        subject: { select: { name: true } },
        feedPost: { select: { id: true, photo: { select: { width: true } } } },
      },
    }),
  ]);

  return {
    active,
    recent,
    summary: summarizeStudy(sessions, { timeZone }),
    bySubject: studyBySubject(
      sessions.map((session) => ({
        startedAt: session.startedAt,
        durationSeconds: session.durationSeconds,
        subjectName: session.subject?.name,
      })),
      { timeZone },
    ),
  };
}

// ---------------------------------------------------------------------------
// Metas semanais
// ---------------------------------------------------------------------------

/**
 * Apaga uma sessão encerrada. A publicação do feed depende da sessão e some
 * junto, com curtidas e comentários: só com `withPost`.
 */
export async function deleteStudySession(
  userId: string,
  sessionId: string,
  { withPost }: { withPost: boolean },
): Promise<void> {
  const { count } = await prisma.studySession.deleteMany({
    where: {
      id: sessionId,
      userId,
      status: { in: ["DONE", "ABANDONED"] },
      ...(withPost ? {} : { feedPost: { is: null } }),
    },
  });
  if (count > 0) return;

  const session = await prisma.studySession.findFirst({
    where: { id: sessionId, userId },
    select: { status: true },
  });
  if (!session) throw new StudyError("Sessão não encontrada.", 404);
  if (session.status === "RUNNING" || session.status === "PAUSED") {
    throw new StudyError("Finalize a sessão antes de apagar.", 409);
  }
  throw new StudyError("Esta sessão está publicada no feed.", 409);
}

export async function getGoals(userId: string) {
  return prisma.studyGoal.findMany({
    where: { userId },
    include: { subject: { select: { name: true } } },
    orderBy: { updatedAt: "desc" },
  });
}

export async function upsertGoal(userId: string, input: GoalInput) {
  if (input.subjectId) {
    const subject = await prisma.subject.findUnique({
      where: { id: input.subjectId },
      select: { id: true },
    });
    if (!subject) throw new StudyError("Matéria inválida.", 404);
  }

  const subjectId = input.subjectId ?? null;
  const existing = await prisma.studyGoal.findFirst({
    where: { userId, subjectId },
    select: { id: true },
  });

  if (existing) {
    return prisma.studyGoal.update({
      where: { id: existing.id },
      data: { weeklyMinutes: input.weeklyMinutes },
    });
  }

  return prisma.studyGoal.create({
    data: { userId, subjectId, weeklyMinutes: input.weeklyMinutes },
  });
}

// ---------------------------------------------------------------------------
// Perfil público
// ---------------------------------------------------------------------------

export type PublicProfile = {
  user: {
    name: string;
    handle: string;
    bio: string | null;
    /** usuário do Instagram, sem @ */
    instagram: string | null;
    image: string | null;
    createdAt: Date;
    reputation: number;
    /** pontos das perguntas, que definem o cargo decorativo */
    points: number;
    /** selo de verificado: conta premium */
    verified: boolean;
    institution: string | null;
    course: string | null;
    /** para comparar com quem está vendo */
    affiliation: { institutionId: string | null; courseSlug: string | null };
  };
  summary: StudySummary;
  heatmap: HeatmapCell[][];
  topSubjects: Array<{ subjectId: string; name: string; seconds: number }>;
  /** tempo por dia e por matéria nos últimos 7 dias (só sessões públicas) */
  recentDays: ReturnType<typeof studyBySubject>;
  documents: DocumentWithRelations[];
  publicSessionsCount: number;
};

/**
 * Dados públicos do perfil. Só entram sessões `PUBLIC` ou postadas no feed e
 * documentos aprovados — nada privado vaza para visitantes.
 */
export const getPublicProfile = cache(async function getPublicProfile(
  handle: string,
): Promise<PublicProfile | null> {
  const user = await prisma.user.findUnique({
    where: { handle },
    select: {
      id: true,
      name: true,
      handle: true,
      bio: true,
      instagram: true,
      createdAt: true,
      reputation: true,
      points: true,
      premiumUntil: true,
      timezone: true,
      institutionId: true,
      institution: { select: { name: true } },
      course: { select: { name: true, slug: true } },
    },
  });

  if (!user) return null;

  const [sessions, documents, avatarUrl] = await Promise.all([
    prisma.studySession.findMany({
      // pública, ou postada no feed (que já mostra a duração e a matéria)
      where: {
        userId: user.id,
        status: "DONE",
        OR: [{ visibility: "PUBLIC" }, { feedPost: { isNot: null } }],
      },
      select: {
        startedAt: true,
        durationSeconds: true,
        subjectId: true,
        subject: { select: { name: true } },
      },
    }),
    listPublicDocuments(user.id),
    getAvatarUrl(user.id),
  ]);

  const timeZone = user.timezone ?? "America/Sao_Paulo";
  const summary = summarizeStudy(sessions, { timeZone });
  const heatmap = buildHeatmapWeeks(sessions, { timeZone, weeks: 17 });

  const names: Record<string, string> = {};
  for (const session of sessions) {
    if (session.subjectId && session.subject) {
      names[session.subjectId] = session.subject.name;
    }
  }

  return {
    user: {
      name: user.name,
      handle: user.handle,
      bio: user.bio,
      instagram: user.instagram,
      image: avatarUrl,
      createdAt: user.createdAt,
      reputation: user.reputation,
      points: user.points,
      verified: premiumActive(user.premiumUntil),
      institution: user.institution?.name ?? null,
      course: user.course?.name ?? null,
      affiliation: {
        institutionId: user.institutionId,
        courseSlug: user.course?.slug ?? null,
      },
    },
    summary,
    heatmap,
    topSubjects: topSubjectsByTime(sessions, names),
    recentDays: studyBySubject(
      sessions.map((session) => ({
        startedAt: session.startedAt,
        durationSeconds: session.durationSeconds,
        subjectName: session.subject?.name,
      })),
      { timeZone },
    ),
    documents,
    publicSessionsCount: sessions.length,
  };
});

/**
 * Os números do próprio usuário para a página "Perfil": aqui entram também as
 * sessões privadas, porque só ele vê (a página pública continua só com as
 * públicas).
 */
export async function getOwnProfileStats(userId: string, timeZone = "America/Sao_Paulo") {
  const since = new Date(Date.now() - 17 * 7 * 24 * 60 * 60 * 1000);
  const sessions = await prisma.studySession.findMany({
    where: { userId, status: "DONE", startedAt: { gte: since } },
    select: {
      startedAt: true,
      durationSeconds: true,
      subjectId: true,
      subject: { select: { name: true } },
    },
  });

  const names: Record<string, string> = {};
  for (const session of sessions) {
    if (session.subjectId && session.subject) names[session.subjectId] = session.subject.name;
  }

  return {
    summary: summarizeStudy(sessions, { timeZone }),
    heatmap: buildHeatmapWeeks(sessions, { timeZone, weeks: 17 }),
    topSubjects: topSubjectsByTime(sessions, names),
    recentDays: studyBySubject(
      sessions.map((session) => ({
        startedAt: session.startedAt,
        durationSeconds: session.durationSeconds,
        subjectName: session.subject?.name,
      })),
      { timeZone },
    ),
  };
}
