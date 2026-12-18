import { prisma } from "@respondeaki/db";

import type { NotificationItem, NotificationType } from "@/lib/social";
import { getAvatarUrls } from "@/server/avatars";
import { sendPushToUser } from "@/server/push";

const MAX_ITEMS = 30;
const PREVIEW_LENGTH = 80;

const likeKey = (actorId: string, postId: string) => `like:${actorId}:${postId}`;
const followKey = (actorId: string, userId: string) =>
  `follow:${actorId}:${userId}`;

type NewNotification = {
  userId: string;
  actorId: string;
  type: NotificationType;
  feedPostId?: string;
  feedCommentId?: string;
  dedupeKey?: string;
};

/** Avisar é secundário: se falhar, a curtida ou o comentário continua valendo. */
async function notify(data: NewNotification): Promise<void> {
  if (data.userId === data.actorId) return;
  try {
    const created = await prisma.notification.createMany({
      data: [data],
      skipDuplicates: true,
    });
    if (created.count > 0) {
      const actor = await prisma.user.findUnique({
        where: { id: data.actorId },
        select: { name: true, handle: true },
      });
      if (actor) {
        const href = data.feedPostId
          ? `/feed/${data.feedPostId}`
          : `/u/${actor.handle}`;
        const pushText: Record<NotificationType, { title: string; body: string }> = {
          LIKE: {
            title: "Nova curtida",
            body: `${actor.name} curtiu sua publicação.`,
          },
          COMMENT: {
            title: "Novo comentário",
            body: `${actor.name} comentou na sua publicação.`,
          },
          REPLY: {
            title: "Nova resposta",
            body: `${actor.name} respondeu seu comentário.`,
          },
          FOLLOW: {
            title: "Novo seguidor",
            body: `${actor.name} começou a seguir você.`,
          },
        };
        void sendPushToUser(data.userId, { ...pushText[data.type], href });
      }
    }
  } catch (error) {
    console.error("[notifications]", error);
  }
}

/** O que já foi lido fica: assim repetir a ação não manda o aviso de novo. */
async function withdraw(dedupeKey: string): Promise<void> {
  try {
    await prisma.notification.deleteMany({ where: { dedupeKey, readAt: null } });
  } catch (error) {
    console.error("[notifications]", error);
  }
}

export function notifyLike(userId: string, actorId: string, postId: string) {
  return notify({
    userId,
    actorId,
    type: "LIKE",
    feedPostId: postId,
    dedupeKey: likeKey(actorId, postId),
  });
}

export function withdrawLike(actorId: string, postId: string) {
  return withdraw(likeKey(actorId, postId));
}

export function notifyComment(
  userId: string,
  actorId: string,
  postId: string,
  commentId: string,
) {
  return notify({
    userId,
    actorId,
    type: "COMMENT",
    feedPostId: postId,
    feedCommentId: commentId,
  });
}

export function notifyReply(
  userId: string,
  actorId: string,
  postId: string,
  commentId: string,
) {
  return notify({
    userId,
    actorId,
    type: "REPLY",
    feedPostId: postId,
    feedCommentId: commentId,
  });
}

export function notifyFollow(userId: string, actorId: string) {
  return notify({
    userId,
    actorId,
    type: "FOLLOW",
    dedupeKey: followKey(actorId, userId),
  });
}

export function withdrawFollow(userId: string, actorId: string) {
  return withdraw(followKey(actorId, userId));
}

export async function countUnread(userId: string): Promise<number> {
  return prisma.notification.count({ where: { userId, readAt: null } });
}

export async function listNotifications(
  userId: string,
): Promise<NotificationItem[]> {
  const rows = await prisma.notification.findMany({
    where: { userId, type: { in: ["LIKE", "COMMENT", "REPLY", "FOLLOW"] } },
    orderBy: [{ createdAt: "desc" }, { id: "desc" }],
    take: MAX_ITEMS,
    select: {
      id: true,
      type: true,
      readAt: true,
      createdAt: true,
      feedPostId: true,
      actor: { select: { id: true, name: true, handle: true } },
      feedComment: { select: { text: true } },
    },
  });

  const avatars = await getAvatarUrls(
    rows.flatMap((row) => (row.actor ? [row.actor.id] : [])),
  );

  return rows.flatMap((row) => {
    if (!row.actor) return [];
    const text = row.feedComment?.text ?? null;
    return [
      {
        id: row.id,
        type: row.type as NotificationType,
        unread: row.readAt === null,
        createdAt: row.createdAt.toISOString(),
        actor: {
          name: row.actor.name,
          handle: row.actor.handle,
          avatarUrl: avatars.get(row.actor.id) ?? null,
        },
        preview:
          text && text.length > PREVIEW_LENGTH
            ? `${text.slice(0, PREVIEW_LENGTH).trimEnd()}…`
            : text,
        href: row.feedPostId
          ? `/feed/${row.feedPostId}`
          : `/u/${row.actor.handle}`,
      },
    ];
  });
}

/**
 * Marca como lido só o que existia até `until`: um aviso que chega enquanto a
 * caixa está aberta continua novo.
 */
export async function markRead(userId: string, until: Date): Promise<void> {
  await prisma.notification.updateMany({
    where: { userId, readAt: null, createdAt: { lte: until } },
    data: { readAt: new Date() },
  });
}
