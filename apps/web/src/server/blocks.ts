import { prisma } from "@respondeaki/db";

import { HttpError } from "@/lib/api-route";

/** Todos os IDs de usuários bloqueados por `userId` ou que bloquearam `userId`. */
export async function getBlockedUserIds(userId: string): Promise<string[]> {
  const rows = await prisma.userBlock.findMany({
    where: {
      OR: [{ blockerId: userId }, { blockedId: userId }],
    },
    select: { blockerId: true, blockedId: true },
  });
  const ids = new Set<string>();
  for (const row of rows) {
    ids.add(row.blockerId === userId ? row.blockedId : row.blockerId);
  }
  return [...ids];
}

/** `true` se qualquer um dos dois usuários bloqueou o outro. */
export async function isBlockedBetween(a: string, b: string): Promise<boolean> {
  if (a === b) return false;
  const count = await prisma.userBlock.count({
    where: {
      OR: [
        { blockerId: a, blockedId: b },
        { blockerId: b, blockedId: a },
      ],
    },
  });
  return count > 0;
}

/** `true` se `blockerId` bloqueou `blockedId`. */
export async function hasBlocked(
  blockerId: string,
  blockedId: string,
): Promise<boolean> {
  if (blockerId === blockedId) return false;
  const row = await prisma.userBlock.findUnique({
    where: { blockerId_blockedId: { blockerId, blockedId } },
    select: { blockerId: true },
  });
  return Boolean(row);
}

/**
 * Bloqueia um usuário pelo @handle e desfaz automaticamente o "seguir" nos dois sentidos.
 */
export async function blockUser(
  blockerId: string,
  handle: string,
): Promise<void> {
  const target = await prisma.user.findUnique({
    where: { handle },
    select: { id: true },
  });
  if (!target) throw new HttpError("Pessoa não encontrada.", 404);
  if (target.id === blockerId) {
    throw new HttpError("Você não pode bloquear a si mesmo.", 422);
  }

  await prisma.$transaction([
    prisma.userBlock.upsert({
      where: { blockerId_blockedId: { blockerId, blockedId: target.id } },
      create: { blockerId, blockedId: target.id },
      update: {},
    }),
    prisma.follow.deleteMany({
      where: {
        OR: [
          { followerId: blockerId, followingId: target.id },
          { followerId: target.id, followingId: blockerId },
        ],
      },
    }),
  ]);
}

export async function unblockUser(
  blockerId: string,
  handle: string,
): Promise<void> {
  const target = await prisma.user.findUnique({
    where: { handle },
    select: { id: true },
  });
  if (!target) throw new HttpError("Pessoa não encontrada.", 404);

  await prisma.userBlock.deleteMany({
    where: { blockerId, blockedId: target.id },
  });
}

export type BlockedUserItem = {
  id: string;
  name: string;
  handle: string;
  createdAt: string;
};

/** Lista as pessoas que `blockerId` bloqueou, para gerenciar em Editar perfil. */
export async function listBlockedUsers(
  blockerId: string,
): Promise<BlockedUserItem[]> {
  const rows = await prisma.userBlock.findMany({
    where: { blockerId },
    orderBy: { createdAt: "desc" },
    select: {
      createdAt: true,
      blocked: { select: { id: true, name: true, handle: true } },
    },
  });
  return rows.map((row) => ({
    id: row.blocked.id,
    name: row.blocked.name,
    handle: row.blocked.handle,
    createdAt: row.createdAt.toISOString(),
  }));
}
