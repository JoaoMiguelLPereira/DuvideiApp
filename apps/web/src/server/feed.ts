import {
  MAX_FEED_PHOTO_BYTES,
  MIN_FEED_SESSION_SECONDS,
  type CreateFeedPostInput,
} from "@respondeaki/core";
import { prisma, type Prisma } from "@respondeaki/db";

import { detectImageType } from "@/lib/images";
import { getAvatarUrls } from "@/server/avatars";

export class FeedError extends Error {
  constructor(
    message: string,
    readonly status = 400,
  ) {
    super(message);
    this.name = "FeedError";
  }
}

const PAGE_SIZE = 20;

export type FeedItem = {
  id: string;
  text: string | null;
  createdAt: Date;
  author: { id: string; name: string; handle: string; avatarUrl: string | null };
  session: { durationSeconds: number; subject: string | null } | null;
  photo: { url: string; width: number; height: number } | null;
  likes: number;
  comments: number;
  liked: boolean;
};

const itemSelect = (viewerId: string) =>
  ({
    id: true,
    text: true,
    createdAt: true,
    author: { select: { id: true, name: true, handle: true } },
    session: {
      select: { durationSeconds: true, subject: { select: { name: true } } },
    },
    photo: { select: { width: true, height: true } },
    likes: { where: { userId: viewerId }, select: { userId: true } },
    _count: { select: { likes: true, comments: true } },
  }) satisfies Prisma.FeedPostSelect;

type FeedRow = Prisma.FeedPostGetPayload<{
  select: ReturnType<typeof itemSelect>;
}>;

async function toItems(rows: FeedRow[]): Promise<FeedItem[]> {
  const avatars = await getAvatarUrls(rows.map((post) => post.author.id));

  return rows.map((post) => ({
    id: post.id,
    text: post.text,
    createdAt: post.createdAt,
    author: {
      ...post.author,
      avatarUrl: avatars.get(post.author.id) ?? null,
    },
    session: post.session
      ? {
          durationSeconds: post.session.durationSeconds ?? 0,
          subject: post.session.subject?.name ?? null,
        }
      : null,
    photo: post.photo
      ? { ...post.photo, url: `/api/feed/${post.id}/photo` }
      : null,
    likes: post._count.likes,
    comments: post._count.comments,
    liked: post.likes.length > 0,
  }));
}

/**
 * Publicações mais recentes, de todos os usuários. Com `onlyFollowing`, só as
 * de quem `viewerId` segue e as dele mesmo.
 */
export async function listFeed({
  viewerId,
  cursor,
  onlyFollowing = false,
}: {
  viewerId: string;
  cursor?: string;
  onlyFollowing?: boolean;
}): Promise<{ items: FeedItem[]; nextCursor: string | null }> {
  const posts = await prisma.feedPost.findMany({
    where: onlyFollowing
      ? {
          OR: [
            { authorId: viewerId },
            { author: { followers: { some: { followerId: viewerId } } } },
          ],
        }
      : undefined,
    orderBy: [{ createdAt: "desc" }, { id: "desc" }],
    take: PAGE_SIZE + 1,
    ...(cursor ? { cursor: { id: cursor }, skip: 1 } : {}),
    select: itemSelect(viewerId),
  });

  const page = posts.slice(0, PAGE_SIZE);

  return {
    items: await toItems(page),
    nextCursor:
      posts.length > PAGE_SIZE ? (page[page.length - 1]?.id ?? null) : null,
  };
}

export async function getFeedItem(
  postId: string,
  viewerId: string,
): Promise<FeedItem | null> {
  const post = await prisma.feedPost.findUnique({
    where: { id: postId },
    select: itemSelect(viewerId),
  });
  return post ? (await toItems([post]))[0] : null;
}

/** Sessões concluídas que o usuário ainda não publicou. */
export async function listShareableSessions(userId: string) {
  return prisma.studySession.findMany({
    where: {
      userId,
      status: "DONE",
      durationSeconds: { gte: MIN_FEED_SESSION_SECONDS },
      feedPost: { is: null },
    },
    orderBy: { startedAt: "desc" },
    take: 20,
    select: {
      id: true,
      startedAt: true,
      durationSeconds: true,
      subject: { select: { name: true } },
    },
  });
}

export async function createFeedPost(
  authorId: string,
  input: CreateFeedPostInput,
  photoBytes: Buffer | null,
): Promise<{ id: string }> {
  if (!input.sessionId && !photoBytes) {
    throw new FeedError("Escolha uma sessão de estudo ou uma foto.", 422);
  }

  if (input.sessionId) {
    const session = await prisma.studySession.findFirst({
      where: {
        id: input.sessionId,
        userId: authorId,
        status: "DONE",
        durationSeconds: { gte: MIN_FEED_SESSION_SECONDS },
      },
      select: { feedPost: { select: { id: true } } },
    });
    if (!session) throw new FeedError("Sessão de estudo inválida.", 404);
    if (session.feedPost) {
      throw new FeedError("Você já publicou esta sessão.", 409);
    }
  }

  let photo: {
    contentType: string;
    bytes: Uint8Array<ArrayBuffer>;
    width: number;
    height: number;
  } | null = null;

  if (photoBytes) {
    if (photoBytes.byteLength > MAX_FEED_PHOTO_BYTES) {
      throw new FeedError("A foto é grande demais.", 413);
    }
    const contentType = detectImageType(photoBytes);
    if (!contentType || !input.photoWidth || !input.photoHeight) {
      throw new FeedError("Envie uma imagem JPG, PNG ou WebP.", 422);
    }
    photo = {
      contentType,
      bytes: new Uint8Array(photoBytes),
      width: input.photoWidth,
      height: input.photoHeight,
    };
  }

  try {
    return await prisma.feedPost.create({
      data: {
        authorId,
        sessionId: input.sessionId ?? null,
        text: input.text || null,
        ...(photo ? { photo: { create: photo } } : {}),
      },
      select: { id: true },
    });
  } catch (error) {
    // dois envios da mesma sessão ao mesmo tempo
    if ((error as { code?: string }).code === "P2002") {
      throw new FeedError("Você já publicou esta sessão.", 409);
    }
    throw error;
  }
}

/** O autor apaga o que é seu; moderadores apagam qualquer publicação. */
export async function deleteFeedPost(
  postId: string,
  user: { id: string; moderator: boolean },
): Promise<void> {
  const { count } = await prisma.feedPost.deleteMany({
    where: { id: postId, ...(user.moderator ? {} : { authorId: user.id }) },
  });
  if (count === 0) throw new FeedError("Publicação não encontrada.", 404);
}

export async function readFeedPhoto(postId: string) {
  return prisma.feedPhoto.findUnique({
    where: { postId },
    select: { contentType: true, bytes: true },
  });
}
