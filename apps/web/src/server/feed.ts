import {
  MAX_FEED_PHOTO_BYTES,
  MIN_FEED_SESSION_SECONDS,
  type CreateFeedPostInput,
} from "@respondeaki/core";
import { prisma } from "@respondeaki/db";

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
};

/** Publicações mais recentes, de todos os usuários. */
export async function listFeed(
  cursor?: string,
): Promise<{ items: FeedItem[]; nextCursor: string | null }> {
  const posts = await prisma.feedPost.findMany({
    orderBy: [{ createdAt: "desc" }, { id: "desc" }],
    take: PAGE_SIZE + 1,
    ...(cursor ? { cursor: { id: cursor }, skip: 1 } : {}),
    select: {
      id: true,
      text: true,
      createdAt: true,
      author: { select: { id: true, name: true, handle: true } },
      session: {
        select: { durationSeconds: true, subject: { select: { name: true } } },
      },
      photo: { select: { width: true, height: true } },
    },
  });

  const page = posts.slice(0, PAGE_SIZE);
  const avatars = await getAvatarUrls(page.map((post) => post.author.id));

  return {
    items: page.map((post) => ({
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
    })),
    nextCursor:
      posts.length > PAGE_SIZE ? (page[page.length - 1]?.id ?? null) : null,
  };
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
