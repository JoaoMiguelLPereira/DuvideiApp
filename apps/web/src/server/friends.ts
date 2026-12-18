import { prisma } from "@respondeaki/db";

import { getAvatarUrls } from "@/server/avatars";
import { getBlockedUserIds } from "@/server/blocks";

/**
 * Amigos são quem a pessoa segue e também a segue de volta. Não há tabela
 * própria: basta um dos dois deixar de seguir para a amizade acabar.
 */
export async function listFriendIds(userId: string): Promise<string[]> {
  const [rows, blocked] = await Promise.all([
    prisma.follow.findMany({
      where: {
        followerId: userId,
        following: { is: { following: { some: { followingId: userId } } } },
      },
      select: { followingId: true },
    }),
    getBlockedUserIds(userId),
  ]);
  const hidden = new Set(blocked);
  return rows.map((row) => row.followingId).filter((id) => !hidden.has(id));
}

export type RankingPeriod = "semana" | "mes";

export const RANKING_DAYS: Record<RankingPeriod, number> = {
  semana: 7,
  mes: 30,
};

export type RankingEntry = {
  id: string;
  name: string;
  handle: string;
  avatarUrl: string | null;
  seconds: number;
  /** posição; empates dividem a mesma posição */
  position: number;
  studyingNow: boolean;
  isMe: boolean;
};

/**
 * Ranking de horas estudadas (cronômetro) entre a pessoa e os amigos dela,
 * nos últimos 7 ou 30 dias. Só conta sessão encerrada, como no ranking dos
 * grupos.
 */
export async function getFriendsRanking(
  userId: string,
  period: RankingPeriod,
): Promise<{ entries: RankingEntry[]; friendCount: number }> {
  const friendIds = await listFriendIds(userId);
  const ids = [userId, ...friendIds];
  const since = new Date(Date.now() - RANKING_DAYS[period] * 86_400_000);

  const [users, totals, running, avatars] = await Promise.all([
    prisma.user.findMany({
      where: { id: { in: ids } },
      select: { id: true, name: true, handle: true },
    }),
    prisma.studySession.groupBy({
      by: ["userId"],
      where: { userId: { in: ids }, status: "DONE", startedAt: { gte: since } },
      _sum: { durationSeconds: true },
    }),
    prisma.studySession.findMany({
      where: { userId: { in: ids }, status: "RUNNING" },
      select: { userId: true },
    }),
    getAvatarUrls(ids),
  ]);

  const seconds = new Map(
    totals.map((row) => [row.userId, row._sum.durationSeconds ?? 0]),
  );
  const studying = new Set(running.map((row) => row.userId));

  const sorted = users
    .map((user) => ({
      id: user.id,
      name: user.name,
      handle: user.handle,
      avatarUrl: avatars.get(user.id) ?? null,
      seconds: seconds.get(user.id) ?? 0,
      studyingNow: studying.has(user.id),
      isMe: user.id === userId,
    }))
    .sort(
      (a, b) =>
        b.seconds - a.seconds ||
        a.name.localeCompare(b.name, "pt-BR") ||
        a.id.localeCompare(b.id),
    );

  const entries: RankingEntry[] = [];
  sorted.forEach((entry, index) => {
    const previous = entries[index - 1];
    const position =
      previous && previous.seconds === entry.seconds
        ? previous.position
        : index + 1;
    entries.push({ ...entry, position });
  });

  return { entries, friendCount: friendIds.length };
}
