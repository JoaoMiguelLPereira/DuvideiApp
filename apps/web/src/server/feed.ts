import {
  MAX_FEED_PHOTO_BYTES,
  type CreateFeedPostInput,
  type FeedPostKind,
} from "@respondeaki/core";
import { prisma, type Prisma } from "@respondeaki/db";

import { detectImageType } from "@/lib/images";
import {
  affinityOf,
  getAffiliation,
  shortInstitution,
  type Affinity,
} from "@/server/affinity";
import { getAvatarUrls } from "@/server/avatars";
import { getBlockedUserIds } from "@/server/blocks";
import {
  BLOCKED_IMAGE_MESSAGE,
  fileAutomaticReport,
  moderateImage,
} from "@/server/image-moderation";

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
  kind: FeedPostKind;
  text: string | null;
  createdAt: Date;
  author: {
    id: string;
    name: string;
    handle: string;
    avatarUrl: string | null;
    /** sigla da faculdade, quando o perfil tem */
    institution: string | null;
    /** em comum com quem está vendo */
    affinity: Affinity | null;
  };
  session: { durationSeconds: number; subject: string | null } | null;
  photo: { url: string; width: number; height: number } | null;
  likes: number;
  comments: number;
  liked: boolean;
  /** escondida até a moderação revisar; só o autor e moderadores a veem */
  hidden: boolean;
};

/** Escondidas ficam de fora para todos, menos para o próprio autor. */
const visibleTo = (viewerId: string): Prisma.FeedPostWhereInput => ({
  OR: [{ hiddenAt: null }, { authorId: viewerId }],
});

const itemSelect = (viewerId: string) =>
  ({
    id: true,
    kind: true,
    text: true,
    createdAt: true,
    hiddenAt: true,
    author: {
      select: {
        id: true,
        name: true,
        handle: true,
        institution: { select: { id: true, slug: true, name: true } },
        course: { select: { slug: true } },
      },
    },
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

async function toItems(
  rows: FeedRow[],
  viewerId: string,
): Promise<FeedItem[]> {
  const [avatars, viewer] = await Promise.all([
    getAvatarUrls(rows.map((post) => post.author.id)),
    getAffiliation(viewerId),
  ]);

  return rows.map((post) => ({
    id: post.id,
    kind: post.kind,
    text: post.text,
    createdAt: post.createdAt,
    author: {
      id: post.author.id,
      name: post.author.name,
      handle: post.author.handle,
      avatarUrl: avatars.get(post.author.id) ?? null,
      institution: post.author.institution
        ? shortInstitution(post.author.institution.slug, post.author.institution.name)
        : null,
      affinity: affinityOf(
        viewer,
        {
          institutionId: post.author.institution?.id ?? null,
          courseSlug: post.author.course?.slug ?? null,
        },
        post.author.id === viewerId,
      ),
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
    hidden: post.hiddenAt !== null,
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
  const blockedIds = await getBlockedUserIds(viewerId);
  const notBlocked =
    blockedIds.length > 0 ? { authorId: { notIn: blockedIds } } : undefined;

  const where: Prisma.FeedPostWhereInput | undefined = onlyFollowing
    ? {
        AND: [
          {
            OR: [
              { authorId: viewerId },
              { author: { followers: { some: { followerId: viewerId } } } },
            ],
          },
          visibleTo(viewerId),
          ...(notBlocked ? [notBlocked] : []),
        ],
      }
    : { AND: [visibleTo(viewerId), ...(notBlocked ? [notBlocked] : [])] };

  const posts = await prisma.feedPost.findMany({
    where,
    orderBy: [{ createdAt: "desc" }, { id: "desc" }],
    take: PAGE_SIZE + 1,
    ...(cursor ? { cursor: { id: cursor }, skip: 1 } : {}),
    select: itemSelect(viewerId),
  });

  const page = posts.slice(0, PAGE_SIZE);

  return {
    items: await toItems(page, viewerId),
    nextCursor:
      posts.length > PAGE_SIZE ? (page[page.length - 1]?.id ?? null) : null,
  };
}

/**
 * Publicações de uma pessoa, das mais novas para as mais antigas, com o total
 * de cada tipo (estudo, projeto, dúvida...) para os filtros do perfil.
 */
export async function listUserPosts({
  authorId,
  viewerId,
  kind,
  take = 30,
}: {
  authorId: string;
  viewerId: string;
  kind?: FeedPostKind;
  take?: number;
}): Promise<{ items: FeedItem[]; counts: Partial<Record<FeedPostKind, number>>; total: number }> {
  const base: Prisma.FeedPostWhereInput = { authorId, ...visibleTo(viewerId) };
  const [posts, kinds] = await Promise.all([
    prisma.feedPost.findMany({
      where: kind ? { ...base, kind } : base,
      orderBy: [{ createdAt: "desc" }, { id: "desc" }],
      take,
      select: itemSelect(viewerId),
    }),
    prisma.feedPost.findMany({ where: base, select: { kind: true } }),
  ]);

  const counts: Partial<Record<FeedPostKind, number>> = {};
  for (const post of kinds) counts[post.kind] = (counts[post.kind] ?? 0) + 1;

  return { items: await toItems(posts, viewerId), counts, total: kinds.length };
}

/** Moderadores veem também as escondidas (o link "ver no feed" da fila). */
export async function getFeedItem(
  postId: string,
  viewerId: string,
  canModerate = false,
): Promise<FeedItem | null> {
  const [post, blockedIds] = await Promise.all([
    prisma.feedPost.findUnique({
      where: { id: postId },
      select: itemSelect(viewerId),
    }),
    getBlockedUserIds(viewerId),
  ]);
  if (!post || blockedIds.includes(post.author.id)) return null;
  if (post.hiddenAt && post.author.id !== viewerId && !canModerate) return null;
  return (await toItems([post], viewerId))[0];
}

/** Sessões concluídas que o usuário ainda não publicou. */
export async function listShareableSessions(userId: string) {
  return prisma.studySession.findMany({
    where: {
      userId,
      status: "DONE",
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
): Promise<{ id: string; hidden: boolean }> {
  // projeto, pesquisa etc. podem ser só texto
  if (!input.sessionId && !photoBytes && !input.text) {
    throw new FeedError("Escreva algo, ou escolha uma sessão de estudo ou uma foto.", 422);
  }

  if (input.sessionId) {
    const session = await prisma.studySession.findFirst({
      where: {
        id: input.sessionId,
        userId: authorId,
        status: "DONE",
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

  // foto bloqueada nem é salva; na dúvida (ou com a API fora) publica
  // escondida e manda para a fila
  const moderation = photo && photoBytes
    ? await moderateImage(photoBytes, photo.contentType)
    : null;
  if (moderation?.verdict === "block") {
    console.warn("[feed] foto bloqueada:", authorId, moderation.reasons.join("; "));
    throw new FeedError(BLOCKED_IMAGE_MESSAGE, 422);
  }
  const needsReview = moderation?.verdict === "review" || moderation?.verdict === "error";

  try {
    const post = await prisma.feedPost.create({
      data: {
        authorId,
        kind: input.kind,
        sessionId: input.sessionId ?? null,
        text: input.text || null,
        ...(needsReview
          ? { hiddenAt: new Date(), hiddenReason: "Moderação automática da foto" }
          : {}),
        ...(photo ? { photo: { create: photo } } : {}),
      },
      select: { id: true },
    });
    if (needsReview) {
      await fileAutomaticReport("FEED_POST", post.id, moderation?.reasons ?? [], "Foto da publicação");
    }
    return { id: post.id, hidden: needsReview };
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

/** Foto do feed só para quem pode ver a publicação. */
export async function canSeeFeedPost(
  postId: string,
  viewer: { id: string; moderator: boolean },
): Promise<boolean> {
  const post = await prisma.feedPost.findUnique({
    where: { id: postId },
    select: { authorId: true, hiddenAt: true },
  });
  if (!post) return false;
  return !post.hiddenAt || post.authorId === viewer.id || viewer.moderator;
}

/**
 * Esconde ou libera uma publicação (moderadores). Liberar não fecha as
 * denúncias: isso continua pela fila.
 */
export async function setFeedPostHidden(
  postId: string,
  hidden: boolean,
  reason?: string,
): Promise<void> {
  const { count } = await prisma.feedPost.updateMany({
    where: { id: postId },
    data: hidden
      ? { hiddenAt: new Date(), hiddenReason: reason ?? "Escondida pela moderação" }
      : { hiddenAt: null, hiddenReason: null },
  });
  if (count === 0) throw new FeedError("Publicação não encontrada.", 404);
}
