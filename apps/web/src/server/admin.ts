import { prisma, type Prisma } from "@respondeaki/db";

import { deleteObject } from "@/lib/storage";

export type AppRole = "USER" | "MODERATOR" | "ADMIN";

export class AdminError extends Error {
  constructor(
    message: string,
    public status = 400,
  ) {
    super(message);
  }
}

const DAY_MS = 24 * 60 * 60 * 1000;
/** Quantos dias os gráficos de evolução mostram. */
export const METRIC_DAYS = 14;

/** Dia no fuso do app (YYYY-MM-DD), para agrupar cadastros e estudo por dia. */
function dayKey(date: Date): string {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "America/Sao_Paulo",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(date);
}

function lastDays(count: number): string[] {
  const now = Date.now();
  return Array.from({ length: count }, (_, index) =>
    dayKey(new Date(now - (count - 1 - index) * DAY_MS)),
  );
}

/** Números gerais do site para a página de administração. */
export async function getSiteMetrics() {
  const now = Date.now();
  const since7 = new Date(now - 7 * DAY_MS);
  const since30 = new Date(now - 30 * DAY_MS);
  const sinceChart = new Date(now - METRIC_DAYS * DAY_MS);

  const [
    totalUsers,
    newUsers7,
    newUsers30,
    verifiedUsers,
    roles,
    activeStudyUsers7,
    studyTotal,
    study7,
    runningSessions,
    documentsByStatus,
    feedPosts7,
    feedPostsTotal,
    openReports,
    recentUsers,
    recentSessions,
  ] = await Promise.all([
    prisma.user.count(),
    prisma.user.count({ where: { createdAt: { gte: since7 } } }),
    prisma.user.count({ where: { createdAt: { gte: since30 } } }),
    prisma.user.count({ where: { emailVerified: { not: null } } }),
    prisma.user.groupBy({ by: ["role"], _count: { _all: true } }),
    prisma.studySession.groupBy({
      by: ["userId"],
      where: { startedAt: { gte: since7 } },
    }),
    prisma.studySession.aggregate({
      where: { status: "DONE" },
      _sum: { durationSeconds: true },
      _count: { _all: true },
    }),
    prisma.studySession.aggregate({
      where: { status: "DONE", startedAt: { gte: since7 } },
      _sum: { durationSeconds: true },
      _count: { _all: true },
    }),
    prisma.studySession.count({
      where: { status: { in: ["RUNNING", "PAUSED"] } },
    }),
    prisma.document.groupBy({
      by: ["status"],
      where: { deletedAt: null },
      _count: { _all: true },
    }),
    prisma.feedPost.count({ where: { createdAt: { gte: since7 } } }),
    prisma.feedPost.count(),
    prisma.report.count({ where: { status: "OPEN" } }),
    prisma.user.findMany({
      where: { createdAt: { gte: sinceChart } },
      select: { createdAt: true },
    }),
    prisma.studySession.findMany({
      where: { status: "DONE", startedAt: { gte: sinceChart } },
      select: { startedAt: true, durationSeconds: true },
    }),
  ]);

  const days = lastDays(METRIC_DAYS);
  const signups = new Map(days.map((day) => [day, 0]));
  for (const user of recentUsers) {
    const key = dayKey(user.createdAt);
    if (signups.has(key)) signups.set(key, (signups.get(key) ?? 0) + 1);
  }
  const studySeconds = new Map(days.map((day) => [day, 0]));
  for (const session of recentSessions) {
    const key = dayKey(session.startedAt);
    if (studySeconds.has(key)) {
      studySeconds.set(key, (studySeconds.get(key) ?? 0) + (session.durationSeconds ?? 0));
    }
  }

  const roleCount = (role: AppRole) =>
    roles.find((item) => item.role === role)?._count._all ?? 0;
  const docCount = (status: string) =>
    documentsByStatus.find((item) => item.status === status)?._count._all ?? 0;

  return {
    users: {
      total: totalUsers,
      new7: newUsers7,
      new30: newUsers30,
      verified: verifiedUsers,
      admins: roleCount("ADMIN"),
      moderators: roleCount("MODERATOR"),
      activeStudy7: activeStudyUsers7.length,
    },
    study: {
      totalHours: (studyTotal._sum.durationSeconds ?? 0) / 3600,
      totalSessions: studyTotal._count._all,
      hours7: (study7._sum.durationSeconds ?? 0) / 3600,
      sessions7: study7._count._all,
      running: runningSessions,
    },
    content: {
      documentsApproved: docCount("APPROVED"),
      documentsPending: docCount("PENDING"),
      documentsRemoved: docCount("REMOVED") + docCount("REJECTED"),
      feedPostsTotal,
      feedPosts7,
      openReports,
    },
    daily: days.map((day) => ({
      day,
      signups: signups.get(day) ?? 0,
      studyHours: (studySeconds.get(day) ?? 0) / 3600,
    })),
  };
}

export type SiteMetrics = Awaited<ReturnType<typeof getSiteMetrics>>;

/** Contas para a tabela do admin, com busca por nome, @ ou e-mail. */
export async function listUsersForAdmin(query: string, limit = 100) {
  const q = query.trim();
  const where: Prisma.UserWhereInput = q
    ? {
        OR: [
          { name: { contains: q, mode: "insensitive" } },
          { handle: { contains: q.replace(/^@/, ""), mode: "insensitive" } },
          { email: { contains: q, mode: "insensitive" } },
        ],
      }
    : {};

  const [users, total] = await Promise.all([
    prisma.user.findMany({
      where,
      orderBy: { createdAt: "desc" },
      take: limit,
      select: {
        id: true,
        name: true,
        handle: true,
        email: true,
        role: true,
        premiumUntil: true,
        emailVerified: true,
        passwordHash: true,
        createdAt: true,
        institution: { select: { name: true } },
        course: { select: { name: true } },
        _count: {
          select: {
            documents: true,
            studySessions: true,
            feedPosts: true,
            followers: true,
          },
        },
      },
    }),
    prisma.user.count({ where }),
  ]);

  const ids = users.map((user) => user.id);
  const [studyTotals, lastSessions] = ids.length
    ? await Promise.all([
        prisma.studySession.groupBy({
          by: ["userId"],
          where: { userId: { in: ids }, status: "DONE" },
          _sum: { durationSeconds: true },
        }),
        prisma.studySession.groupBy({
          by: ["userId"],
          where: { userId: { in: ids } },
          _max: { startedAt: true },
        }),
      ])
    : [[], []];

  return {
    total,
    users: users.map((user) => ({
      id: user.id,
      name: user.name,
      handle: user.handle,
      email: user.email,
      role: user.role as AppRole,
      premiumUntil:
        user.premiumUntil && user.premiumUntil.getTime() > Date.now()
          ? user.premiumUntil.toISOString()
          : null,
      verified: Boolean(user.emailVerified),
      hasPassword: Boolean(user.passwordHash),
      createdAt: user.createdAt.toISOString(),
      institution: user.institution?.name ?? null,
      course: user.course?.name ?? null,
      documents: user._count.documents,
      sessions: user._count.studySessions,
      feedPosts: user._count.feedPosts,
      followers: user._count.followers,
      studyHours:
        (studyTotals.find((item) => item.userId === user.id)?._sum.durationSeconds ?? 0) /
        3600,
      lastStudyAt:
        lastSessions
          .find((item) => item.userId === user.id)
          ?._max.startedAt?.toISOString() ?? null,
    })),
  };
}

export type AdminUserRow = Awaited<ReturnType<typeof listUsersForAdmin>>["users"][number];

async function getTarget(targetId: string) {
  const target = await prisma.user.findUnique({
    where: { id: targetId },
    select: { id: true, role: true },
  });
  if (!target) throw new AdminError("Conta não encontrada.", 404);
  return target;
}

/** Impede que o site fique sem nenhum administrador. */
async function assertNotLastAdmin(target: { role: string }) {
  if (target.role !== "ADMIN") return;
  const admins = await prisma.user.count({ where: { role: "ADMIN" } });
  if (admins <= 1) {
    throw new AdminError("O site precisa de pelo menos um administrador.", 409);
  }
}

export async function setUserRole(actorId: string, targetId: string, role: AppRole) {
  if (actorId === targetId) {
    throw new AdminError("Você não pode mudar o seu próprio papel.", 409);
  }
  const target = await getTarget(targetId);
  if (target.role === role) return target;
  if (role !== "ADMIN") await assertNotLastAdmin(target);

  return prisma.user.update({
    where: { id: targetId },
    data: { role },
    select: { id: true, role: true },
  });
}

/**
 * Dá `months` meses de premium, somados ao que a pessoa ainda tem; com 0,
 * tira o premium na hora.
 */
export async function setUserPremium(targetId: string, months: number) {
  await getTarget(targetId);
  let premiumUntil: Date | null = null;
  if (months > 0) {
    const current = await prisma.user.findUnique({
      where: { id: targetId },
      select: { premiumUntil: true },
    });
    const now = new Date();
    const base =
      current?.premiumUntil && current.premiumUntil > now ? current.premiumUntil : now;
    premiumUntil = new Date(base);
    premiumUntil.setMonth(premiumUntil.getMonth() + months);
  }
  return prisma.user.update({
    where: { id: targetId },
    data: { premiumUntil },
    select: { id: true, premiumUntil: true },
  });
}

/** Desconecta a conta em todos os aparelhos (o próximo pedido derruba o cookie). */
export async function revokeUserSessions(targetId: string) {
  await getTarget(targetId);
  await prisma.user.update({
    where: { id: targetId },
    data: { sessionEpoch: { increment: 1 } },
  });
}

/** Apaga a conta, os materiais enviados por ela e os arquivos desses materiais. */
export async function deleteUserAsAdmin(actorId: string, targetId: string) {
  if (actorId === targetId) {
    throw new AdminError("Você não pode apagar a sua própria conta por aqui.", 409);
  }
  const target = await getTarget(targetId);
  await assertNotLastAdmin(target);

  const documents = await prisma.document.findMany({
    where: { authorId: targetId },
    select: { fileKey: true, thumbnailKey: true },
  });

  // os materiais não caem em cascata com a conta: saem antes, na mesma transação
  await prisma.$transaction([
    prisma.document.deleteMany({ where: { authorId: targetId } }),
    prisma.user.delete({ where: { id: targetId } }),
  ]);

  await Promise.all(
    documents.flatMap((document) =>
      [document.fileKey, document.thumbnailKey]
        .filter((key): key is string => Boolean(key))
        .map((key) => deleteObject(key)),
    ),
  );
}
