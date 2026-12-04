import { prisma } from "@respondeaki/db";

import type {
  ConversationItem,
  MessageItem,
  NewMessagesPage,
  PersonRef,
  ThreadPage,
} from "@/lib/social";
import { getAvatarUrls } from "@/server/avatars";

const PAGE_SIZE = 40;
const MAX_CONVERSATIONS = 50;
const PREVIEW_LENGTH = 80;

export class MessageError extends Error {
  constructor(
    message: string,
    readonly status = 400,
  ) {
    super(message);
    this.name = "MessageError";
  }
}

/** Cada dupla tem uma conversa só: o par é guardado sempre em ordem. */
function pair(a: string, b: string): { userAId: string; userBId: string } {
  return a < b ? { userAId: a, userBId: b } : { userAId: b, userBId: a };
}

function preview(text: string): string {
  const line = text.replace(/\s+/g, " ").trim();
  return line.length > PREVIEW_LENGTH
    ? `${line.slice(0, PREVIEW_LENGTH).trimEnd()}…`
    : line;
}

async function findPerson(handle: string) {
  const person = await prisma.user.findUnique({
    where: { handle },
    select: { id: true, name: true, handle: true },
  });
  if (!person) throw new MessageError("Pessoa não encontrada.", 404);
  return person;
}

async function toPersonRef(person: {
  id: string;
  name: string;
  handle: string;
}): Promise<PersonRef> {
  const avatars = await getAvatarUrls([person.id]);
  return {
    name: person.name,
    handle: person.handle,
    avatarUrl: avatars.get(person.id) ?? null,
  };
}

function toItem(
  row: { id: string; text: string; createdAt: Date; senderId: string },
  viewerId: string,
): MessageItem {
  return {
    id: row.id,
    text: row.text,
    createdAt: row.createdAt.toISOString(),
    fromMe: row.senderId === viewerId,
  };
}

export async function countUnreadMessages(userId: string): Promise<number> {
  return prisma.message.count({ where: { recipientId: userId, readAt: null } });
}

export async function listConversations(
  userId: string,
): Promise<ConversationItem[]> {
  const rows = await prisma.conversation.findMany({
    where: { OR: [{ userAId: userId }, { userBId: userId }] },
    orderBy: { lastMessageAt: "desc" },
    take: MAX_CONVERSATIONS,
    select: {
      id: true,
      userA: { select: { id: true, name: true, handle: true } },
      userB: { select: { id: true, name: true, handle: true } },
      messages: {
        orderBy: { createdAt: "desc" },
        take: 1,
        select: { text: true, senderId: true, createdAt: true },
      },
    },
  });

  const unread = await prisma.message.groupBy({
    by: ["conversationId"],
    where: {
      recipientId: userId,
      readAt: null,
      conversationId: { in: rows.map((row) => row.id) },
    },
    _count: { _all: true },
  });
  const unreadBy = new Map(
    unread.map((group) => [group.conversationId, group._count._all]),
  );

  const others = rows.map((row) =>
    row.userA.id === userId ? row.userB : row.userA,
  );
  const avatars = await getAvatarUrls(others.map((other) => other.id));

  return rows.map((row, index) => {
    const other = others[index];
    const last = row.messages[0];
    return {
      id: row.id,
      other: {
        name: other.name,
        handle: other.handle,
        avatarUrl: avatars.get(other.id) ?? null,
      },
      lastMessage: last
        ? {
            text: preview(last.text),
            fromMe: last.senderId === userId,
            createdAt: last.createdAt.toISOString(),
          }
        : null,
      unread: unreadBy.get(row.id) ?? 0,
    };
  });
}

export type ThreadCursor = {
  /** só as mensagens a partir deste instante (para buscar as novas) */
  after?: Date;
  /** só as mensagens antes deste instante (para carregar as antigas) */
  before?: Date;
};

/**
 * Mensagens da conversa com `handle`, da mais antiga para a mais nova. Abrir a
 * conversa marca como lido o que a outra pessoa mandou.
 */
export async function getThread(
  viewerId: string,
  handle: string,
  cursor: ThreadCursor = {},
): Promise<ThreadPage> {
  const person = await findPerson(handle);
  if (person.id === viewerId) {
    throw new MessageError("Você não pode mandar mensagem para si mesmo.", 422);
  }

  const other = await toPersonRef(person);
  const conversation = await prisma.conversation.findUnique({
    where: { userAId_userBId: pair(viewerId, person.id) },
    select: { id: true },
  });
  if (!conversation) {
    return { other, messages: [], hasOlder: false, seenUntil: null };
  }

  const createdAt = cursor.after
    ? { gte: cursor.after }
    : cursor.before
      ? { lt: cursor.before }
      : undefined;

  // as novas vêm em ordem; as antigas, de trás para frente, e são viradas depois
  const rows = await prisma.message.findMany({
    where: { conversationId: conversation.id, createdAt },
    orderBy: [
      { createdAt: cursor.after ? "asc" : "desc" },
      { id: cursor.after ? "asc" : "desc" },
    ],
    take: PAGE_SIZE + 1,
    select: { id: true, text: true, createdAt: true, senderId: true },
  });

  const hasMore = rows.length > PAGE_SIZE;
  const page = rows.slice(0, PAGE_SIZE);
  if (!cursor.after) page.reverse();

  // quem lê o fim da conversa leu o que chegou até agora
  if (!cursor.before) {
    await prisma.message.updateMany({
      where: {
        conversationId: conversation.id,
        recipientId: viewerId,
        readAt: null,
      },
      data: { readAt: new Date() },
    });
  }

  const lastSeen = await prisma.message.findFirst({
    where: {
      conversationId: conversation.id,
      senderId: viewerId,
      readAt: { not: null },
    },
    orderBy: { createdAt: "desc" },
    select: { createdAt: true },
  });

  return {
    other,
    messages: page.map((row) => toItem(row, viewerId)),
    hasOlder: cursor.after ? false : hasMore,
    seenUntil: lastSeen?.createdAt.toISOString() ?? null,
  };
}

/**
 * Conferência rápida da conversa aberta (a tela chama a cada poucos segundos):
 * só as mensagens a partir de `after` e o "visto". Sem pessoa nem foto, a
 * conversa sai numa consulta só e a marcação de lido só grava quando chegou
 * algo da outra pessoa.
 */
export async function getNewMessages(
  viewerId: string,
  handle: string,
  after: Date,
): Promise<NewMessagesPage> {
  const conversation = await prisma.conversation.findFirst({
    where: {
      OR: [
        { userAId: viewerId, userB: { handle } },
        { userBId: viewerId, userA: { handle } },
      ],
    },
    select: { id: true },
  });
  if (!conversation) return { messages: [], seenUntil: null };

  const [rows, lastSeen] = await Promise.all([
    prisma.message.findMany({
      where: { conversationId: conversation.id, createdAt: { gte: after } },
      orderBy: [{ createdAt: "asc" }, { id: "asc" }],
      take: PAGE_SIZE,
      select: {
        id: true,
        text: true,
        createdAt: true,
        senderId: true,
        readAt: true,
      },
    }),
    prisma.message.findFirst({
      where: {
        conversationId: conversation.id,
        senderId: viewerId,
        readAt: { not: null },
      },
      orderBy: { createdAt: "desc" },
      select: { createdAt: true },
    }),
  ]);

  if (rows.some((row) => row.senderId !== viewerId && !row.readAt)) {
    await prisma.message.updateMany({
      where: {
        conversationId: conversation.id,
        recipientId: viewerId,
        readAt: null,
      },
      data: { readAt: new Date() },
    });
  }

  return {
    messages: rows.map((row) => toItem(row, viewerId)),
    seenUntil: lastSeen?.createdAt.toISOString() ?? null,
  };
}

export async function sendMessage(
  senderId: string,
  handle: string,
  text: string,
): Promise<MessageItem> {
  const recipient = await findPerson(handle);
  if (recipient.id === senderId) {
    throw new MessageError("Você não pode mandar mensagem para si mesmo.", 422);
  }

  const now = new Date();
  const message = await prisma.$transaction(async (tx) => {
    const conversation = await tx.conversation.upsert({
      where: { userAId_userBId: pair(senderId, recipient.id) },
      create: { ...pair(senderId, recipient.id), lastMessageAt: now },
      update: { lastMessageAt: now },
      select: { id: true },
    });

    return tx.message.create({
      data: {
        conversationId: conversation.id,
        senderId,
        recipientId: recipient.id,
        text,
        createdAt: now,
      },
      select: { id: true, text: true, createdAt: true, senderId: true },
    });
  });

  return toItem(message, senderId);
}
