import { prisma } from "@respondeaki/db";

import { isBlockedBetween } from "@/server/blocks";
import { notifyFollow, withdrawFollow } from "@/server/notifications";

export class FollowError extends Error {
  constructor(
    message: string,
    readonly status = 400,
  ) {
    super(message);
    this.name = "FollowError";
  }
}

async function targetId(handle: string): Promise<string> {
  const target = await prisma.user.findUnique({
    where: { handle },
    select: { id: true },
  });
  if (!target) throw new FollowError("Pessoa não encontrada.", 404);
  return target.id;
}

/** Seguir de novo quem já é seguido não muda nada. */
export async function followUser(
  followerId: string,
  handle: string,
): Promise<void> {
  const followingId = await targetId(handle);
  if (followingId === followerId) {
    throw new FollowError("Você não pode seguir a si mesmo.", 422);
  }
  if (await isBlockedBetween(followerId, followingId)) {
    throw new FollowError("Não é possível seguir esta conta.", 403);
  }

  const { count } = await prisma.follow.createMany({
    data: [{ followerId, followingId }],
    skipDuplicates: true,
  });
  if (count > 0) await notifyFollow(followingId, followerId);
}

export async function unfollowUser(
  followerId: string,
  handle: string,
): Promise<void> {
  const followingId = await targetId(handle);
  await prisma.follow.deleteMany({ where: { followerId, followingId } });
  await withdrawFollow(followingId, followerId);
}

export type FollowState = {
  followers: number;
  following: number;
  /** quem está vendo já segue esta pessoa */
  isFollowing: boolean;
  /** esta pessoa já segue quem está vendo */
  followsYou: boolean;
};

export async function getFollowState(
  handle: string,
  viewerId: string | null,
): Promise<FollowState> {
  const [followers, following, own, back] = await Promise.all([
    prisma.follow.count({ where: { following: { handle } } }),
    prisma.follow.count({ where: { follower: { handle } } }),
    viewerId
      ? prisma.follow.count({
          where: { followerId: viewerId, following: { handle } },
        })
      : 0,
    viewerId
      ? prisma.follow.count({
          where: { followingId: viewerId, follower: { handle } },
        })
      : 0,
  ]);

  return { followers, following, isFollowing: own > 0, followsYou: back > 0 };
}
