import { prisma } from "@respondeaki/db";

import type { FeedCommentItem } from "@/lib/social";
import { getAvatarUrls } from "@/server/avatars";
import { getBlockedUserIds, isBlockedBetween } from "@/server/blocks";
import { canSeeFeedPost, FeedError } from "@/server/feed";
import {
  notifyComment,
  notifyLike,
  notifyReply,
  withdrawLike,
} from "@/server/notifications";

const MAX_COMMENTS = 200;

async function postAuthor(postId: string): Promise<string> {
  const post = await prisma.feedPost.findUnique({
    where: { id: postId },
    select: { authorId: true },
  });
  if (!post) throw new FeedError("Publicação não encontrada.", 404);
  return post.authorId;
}

// a publicação pode ser apagada entre a consulta e a gravação
function rethrow(error: unknown): never {
  if ((error as { code?: string }).code === "P2003") {
    throw new FeedError("Publicação não encontrada.", 404);
  }
  throw error;
}

export async function likePost(postId: string, userId: string): Promise<void> {
  const authorId = await postAuthor(postId);
  if (await isBlockedBetween(userId, authorId)) {
    throw new FeedError("Não é possível interagir com esta publicação.", 403);
  }
  const { count } = await prisma.feedLike
    .createMany({ data: [{ postId, userId }], skipDuplicates: true })
    .catch(rethrow);
  if (count > 0) await notifyLike(authorId, userId, postId);
}

export async function unlikePost(
  postId: string,
  userId: string,
): Promise<void> {
  await prisma.feedLike.deleteMany({ where: { postId, userId } });
  await withdrawLike(userId, postId);
}

type Viewer = { id: string; moderator: boolean };

export type FeedLiker = {
  id: string;
  name: string;
  handle: string;
  avatarUrl: string | null;
  isMe: boolean;
};

const MAX_LIKERS = 300;

/**
 * Quem curtiu a publicação, de quem curtiu por último para o primeiro. Quem
 * tem bloqueio com quem está vendo não aparece (nem conta no total mostrado).
 */
export async function listLikers(
  postId: string,
  viewer: Viewer,
): Promise<{ likers: FeedLiker[]; total: number }> {
  if (!(await canSeeFeedPost(postId, viewer))) {
    throw new FeedError("Publicação não encontrada.", 404);
  }
  const blockedIds = await getBlockedUserIds(viewer.id);
  const where = {
    postId,
    ...(blockedIds.length > 0 ? { userId: { notIn: blockedIds } } : {}),
  };
  const [rows, total] = await Promise.all([
    prisma.feedLike.findMany({
      where,
      orderBy: { createdAt: "desc" },
      take: MAX_LIKERS,
      select: { user: { select: { id: true, name: true, handle: true } } },
    }),
    prisma.feedLike.count({ where }),
  ]);
  const avatars = await getAvatarUrls(rows.map((row) => row.user.id));
  return {
    likers: rows.map(({ user }) => ({
      ...user,
      avatarUrl: avatars.get(user.id) ?? null,
      isMe: user.id === viewer.id,
    })),
    total,
  };
}

/** Os comentários mais recentes, do mais antigo para o mais novo. */
export async function listComments(
  postId: string,
  viewer: Viewer,
): Promise<FeedCommentItem[]> {
  const [authorId, blockedIds] = await Promise.all([
    postAuthor(postId),
    getBlockedUserIds(viewer.id),
  ]);
  const rows = await prisma.feedComment.findMany({
    where: {
      postId,
      ...(blockedIds.length > 0 ? { authorId: { notIn: blockedIds } } : {}),
    },
    orderBy: [{ createdAt: "desc" }, { id: "desc" }],
    take: MAX_COMMENTS,
    select: {
      id: true,
      parentId: true,
      text: true,
      createdAt: true,
      author: { select: { id: true, name: true, handle: true } },
    },
  });

  const avatars = await getAvatarUrls(rows.map((row) => row.author.id));

  return rows.reverse().map((row) => ({
    id: row.id,
    parentId: row.parentId,
    text: row.text,
    createdAt: row.createdAt.toISOString(),
    author: {
      name: row.author.name,
      handle: row.author.handle,
      avatarUrl: avatars.get(row.author.id) ?? null,
    },
    canDelete:
      viewer.moderator ||
      viewer.id === authorId ||
      viewer.id === row.author.id,
    isOwn: viewer.id === row.author.id,
  }));
}

/**
 * Comenta na publicação ou, com `replyToId`, responde um comentário. A
 * resposta fica sempre presa ao comentário do topo da conversa; quem foi
 * respondido recebe o aviso "respondeu seu comentário".
 */
export async function createComment(
  postId: string,
  userId: string,
  text: string,
  replyToId?: string,
): Promise<void> {
  const authorId = await postAuthor(postId);
  if (await isBlockedBetween(userId, authorId)) {
    throw new FeedError("Não é possível comentar nesta publicação.", 403);
  }

  let parentId: string | null = null;
  let repliedAuthorId: string | null = null;
  if (replyToId) {
    const target = await prisma.feedComment.findFirst({
      where: { id: replyToId, postId },
      select: { id: true, parentId: true, authorId: true },
    });
    if (!target) {
      throw new FeedError("Esse comentário foi apagado.", 404);
    }
    if (await isBlockedBetween(userId, target.authorId)) {
      throw new FeedError("Não é possível responder este comentário.", 403);
    }
    parentId = target.parentId ?? target.id;
    repliedAuthorId = target.authorId;
  }

  const comment = await prisma.feedComment
    .create({
      data: { postId, authorId: userId, text, parentId },
      select: { id: true },
    })
    .catch((error: unknown) => {
      if ((error as { code?: string }).code === "P2003" && parentId) {
        throw new FeedError("Esse comentário foi apagado.", 404);
      }
      return rethrow(error);
    });

  if (repliedAuthorId) {
    await notifyReply(repliedAuthorId, userId, postId, comment.id);
  }
  // quem publicou também fica sabendo, a não ser que já tenha sido avisado
  if (authorId !== repliedAuthorId) {
    await notifyComment(authorId, userId, postId, comment.id);
  }
}

/**
 * Apaga quem escreveu, quem publicou ou um moderador. As respostas do
 * comentário somem junto.
 */
export async function deleteComment(
  postId: string,
  commentId: string,
  viewer: Viewer,
): Promise<void> {
  const { count } = await prisma.feedComment.deleteMany({
    where: {
      id: commentId,
      postId,
      ...(viewer.moderator
        ? {}
        : {
            OR: [{ authorId: viewer.id }, { post: { authorId: viewer.id } }],
          }),
    },
  });
  if (count === 0) throw new FeedError("Comentário não encontrado.", 404);
}
