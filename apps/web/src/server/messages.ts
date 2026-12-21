import {
  inviteDeadline,
  MAX_INVITE_DAYS_AHEAD,
  type SendMessageInput,
} from "@respondeaki/core";
import { prisma, type Prisma } from "@respondeaki/db";

import type {
  ConversationItem,
  MessageItem,
  MessageReactions,
  NewMessagesPage,
  PersonRef,
  ThreadPage,
} from "@/lib/social";
import { getAvatarUrls } from "@/server/avatars";
import { getBlockedUserIds, isBlockedBetween } from "@/server/blocks";
import { sendPushToUser } from "@/server/push";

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

/** Tudo o que a tela precisa para desenhar qualquer tipo de mensagem. */
const MESSAGE_SELECT = {
  id: true,
  kind: true,
  text: true,
  createdAt: true,
  senderId: true,
  sessionId: true,
  inviteAt: true,
  inviteStatus: true,
  replyToId: true,
  duelId: true,
  senderReaction: true,
  recipientReaction: true,
  subject: { select: { id: true, name: true } },
  session: {
    select: {
      status: true,
      durationSeconds: true,
      startedAt: true,
      mode: true,
      note: true,
      subject: { select: { name: true } },
    },
  },
} satisfies Prisma.MessageSelect;

type MessageRow = Prisma.MessageGetPayload<{ select: typeof MESSAGE_SELECT }>;

function reactionsOf(
  row: {
    senderId: string;
    senderReaction: string | null;
    recipientReaction: string | null;
  },
  viewerId: string,
): MessageReactions {
  const fromMe = row.senderId === viewerId;
  return {
    mine: fromMe ? row.senderReaction : row.recipientReaction,
    theirs: fromMe ? row.recipientReaction : row.senderReaction,
  };
}

function toItem(row: MessageRow, viewerId: string): MessageItem {
  const item: MessageItem = {
    id: row.id,
    kind: row.kind,
    text: row.text,
    createdAt: row.createdAt.toISOString(),
    fromMe: row.senderId === viewerId,
    reactions: reactionsOf(row, viewerId),
  };

  if (row.kind === "SESSION") {
    const session = row.session;
    item.session =
      session && session.status === "DONE"
        ? {
            subjectName: session.subject?.name ?? null,
            durationSeconds: session.durationSeconds ?? 0,
            startedAt: session.startedAt.toISOString(),
            mode: session.mode,
            note: session.note,
          }
        : null;
  }

  if (row.kind === "INVITE") {
    item.invite = {
      subjectId: row.subject?.id ?? null,
      subjectName: row.subject?.name ?? null,
      at: row.inviteAt?.toISOString() ?? null,
      status: row.inviteStatus ?? "PENDING",
      expiresAt: inviteDeadline({
        at: row.inviteAt,
        sentAt: row.createdAt,
      }).toISOString(),
    };
  }

  if (row.kind === "DUEL") {
    item.duel = row.duelId ? { id: row.duelId } : null;
  }

  if (row.kind === "INVITE_REPLY") {
    item.reply = {
      inviteId: row.replyToId,
      accepted: row.inviteStatus === "ACCEPTED",
    };
  }

  return item;
}

/** Uma linha para a lista de conversas, qualquer que seja o tipo. */
function describe(row: {
  kind: MessageRow["kind"];
  text: string;
  inviteStatus: MessageRow["inviteStatus"];
  subject: { name: string } | null;
  session: { subject: { name: string } | null } | null;
}): string {
  switch (row.kind) {
    case "SESSION":
      return `📚 Sessão de estudo${row.session?.subject ? `: ${row.session.subject.name}` : ""}`;
    case "INVITE":
      return `📅 Convite para estudar${row.subject ? `: ${row.subject.name}` : ""}`;
    case "DUEL":
      return "⚔️ Desafio para um duelo de questões";
    case "INVITE_REPLY":
      return row.inviteStatus === "ACCEPTED"
        ? "✅ Aceitou o convite para estudar"
        : "Recusou o convite para estudar";
    default:
      return preview(row.text);
  }
}

export async function countUnreadMessages(userId: string): Promise<number> {
  return prisma.message.count({ where: { recipientId: userId, readAt: null } });
}

export async function listConversations(
  userId: string,
): Promise<ConversationItem[]> {
  const [allRows, blockedIds] = await Promise.all([
    prisma.conversation.findMany({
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
          select: {
            kind: true,
            text: true,
            senderId: true,
            createdAt: true,
            inviteStatus: true,
            subject: { select: { name: true } },
            session: { select: { subject: { select: { name: true } } } },
          },
        },
      },
    }),
    getBlockedUserIds(userId),
  ]);
  const blockedSet = new Set(blockedIds);
  const rows = allRows.filter((row) => {
    const otherId = row.userA.id === userId ? row.userB.id : row.userA.id;
    return !blockedSet.has(otherId);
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
            text: describe(last),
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
    select: MESSAGE_SELECT,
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
  if (!conversation) return { messages: [], seenUntil: null, reactions: [] };

  const [rows, lastSeen, reacted] = await Promise.all([
    prisma.message.findMany({
      where: { conversationId: conversation.id, createdAt: { gte: after } },
      orderBy: [{ createdAt: "asc" }, { id: "asc" }],
      take: PAGE_SIZE,
      select: { ...MESSAGE_SELECT, readAt: true },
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
    // reações postas ou tiradas nas mensagens que já estão na tela
    prisma.message.findMany({
      where: {
        conversationId: conversation.id,
        reactedAt: { gte: after },
        createdAt: { lt: after },
      },
      orderBy: { reactedAt: "asc" },
      take: PAGE_SIZE,
      select: {
        id: true,
        senderId: true,
        senderReaction: true,
        recipientReaction: true,
      },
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
    reactions: reacted.map((row) => ({
      id: row.id,
      ...reactionsOf(row, viewerId),
    })),
  };
}

/**
 * Reage a uma mensagem da conversa com `handle` (ou tira a reação, com
 * `emoji: null`). Cada pessoa tem uma reação por mensagem; reagir de novo
 * troca o emoji.
 */
export async function reactToMessage(
  viewerId: string,
  handle: string,
  messageId: string,
  emoji: string | null,
): Promise<MessageReactions> {
  const person = await findPerson(handle);
  if (await isBlockedBetween(viewerId, person.id)) {
    throw new MessageError("Não é possível reagir nesta conversa.", 403);
  }

  const message = await prisma.message.findFirst({
    where: {
      id: messageId,
      OR: [
        { senderId: viewerId, recipientId: person.id },
        { senderId: person.id, recipientId: viewerId },
      ],
    },
    select: { senderId: true },
  });
  if (!message) throw new MessageError("Mensagem não encontrada.", 404);

  const reactedAt = new Date();
  const row = await prisma.message.update({
    where: { id: messageId },
    data:
      message.senderId === viewerId
        ? { senderReaction: emoji, reactedAt }
        : { recipientReaction: emoji, reactedAt },
    select: { senderId: true, senderReaction: true, recipientReaction: true },
  });
  return reactionsOf(row, viewerId);
}

/** Grava a mensagem e põe a conversa no topo da lista das duas pessoas. */
async function insertMessage(
  tx: Prisma.TransactionClient,
  senderId: string,
  recipientId: string,
  data: Omit<
    Prisma.MessageUncheckedCreateInput,
    "conversationId" | "senderId" | "recipientId" | "createdAt"
  >,
): Promise<MessageRow> {
  const now = new Date();
  const conversation = await tx.conversation.upsert({
    where: { userAId_userBId: pair(senderId, recipientId) },
    create: { ...pair(senderId, recipientId), lastMessageAt: now },
    update: { lastMessageAt: now },
    select: { id: true },
  });

  return tx.message.create({
    data: {
      ...data,
      conversationId: conversation.id,
      senderId,
      recipientId,
      createdAt: now,
    },
    select: MESSAGE_SELECT,
  });
}

/** O convite para um duelo, criado junto com o duelo (mesma transação). */
export async function insertDuelMessage(
  tx: Prisma.TransactionClient,
  senderId: string,
  recipientId: string,
  duelId: string,
): Promise<MessageItem> {
  const row = await insertMessage(tx, senderId, recipientId, {
    kind: "DUEL",
    text: "",
    duelId,
  });
  return toItem(row, senderId);
}

/** Só sessões concluídas de quem manda podem ser compartilhadas. */
async function checkSession(senderId: string, sessionId: string): Promise<void> {
  const session = await prisma.studySession.findFirst({
    where: { id: sessionId, userId: senderId },
    select: { status: true },
  });
  if (!session) throw new MessageError("Sessão não encontrada.", 404);
  if (session.status !== "DONE") {
    throw new MessageError("Só dá para compartilhar sessões concluídas.", 422);
  }
}

async function checkInvite(
  subjectId: string | null | undefined,
  at: string | null | undefined,
): Promise<Date | null> {
  if (subjectId) {
    const subject = await prisma.subject.findUnique({
      where: { id: subjectId },
      select: { id: true },
    });
    if (!subject) throw new MessageError("Matéria inválida.", 404);
  }
  if (!at) return null;

  const date = new Date(at);
  const now = Date.now();
  // alguns minutos de folga para o relógio do aparelho
  if (date.getTime() < now - 5 * 60 * 1000) {
    throw new MessageError("Escolha um horário que ainda não passou.", 422);
  }
  if (date.getTime() > now + MAX_INVITE_DAYS_AHEAD * 24 * 60 * 60 * 1000) {
    throw new MessageError(
      `Marque para no máximo ${MAX_INVITE_DAYS_AHEAD} dias à frente.`,
      422,
    );
  }
  return date;
}

export async function sendMessage(
  senderId: string,
  handle: string,
  input: SendMessageInput,
): Promise<MessageItem> {
  const recipient = await findPerson(handle);
  if (recipient.id === senderId) {
    throw new MessageError("Você não pode mandar mensagem para si mesmo.", 422);
  }
  if (await isBlockedBetween(senderId, recipient.id)) {
    throw new MessageError("Não é possível enviar mensagens para esta conta.", 403);
  }

  let data: Parameters<typeof insertMessage>[3];
  if (input.kind === "SESSION") {
    await checkSession(senderId, input.sessionId);
    data = { kind: "SESSION", text: input.text, sessionId: input.sessionId };
  } else if (input.kind === "INVITE") {
    data = {
      kind: "INVITE",
      text: input.text,
      subjectId: input.subjectId ?? null,
      inviteAt: await checkInvite(input.subjectId, input.at),
      inviteStatus: "PENDING",
    };
  } else {
    data = { kind: "TEXT", text: input.text };
  }

  const message = await prisma.$transaction((tx) =>
    insertMessage(tx, senderId, recipient.id, data),
  );

  void prisma.user
    .findUnique({
      where: { id: senderId },
      select: { name: true, handle: true },
    })
    .then((sender) => {
      if (!sender) return;
      const body =
        input.kind === "INVITE"
          ? `${sender.name} convidou você para estudar.`
          : input.kind === "SESSION"
            ? `${sender.name} compartilhou uma sessão de estudo.`
            : preview(input.text);
      return sendPushToUser(recipient.id, {
        title: sender.name,
        body,
        href: `/mensagens/${sender.handle}`,
      });
    })
    .catch(() => undefined);

  return toItem(message, senderId);
}

/**
 * Quem recebeu o convite aceita ou recusa. A resposta vira uma mensagem na
 * conversa, e é assim que a tela de quem convidou fica sabendo.
 */
export async function replyToInvite(
  viewerId: string,
  handle: string,
  inviteId: string,
  accept: boolean,
): Promise<{ invite: MessageItem; reply: MessageItem }> {
  const person = await findPerson(handle);
  const invite = await prisma.message.findFirst({
    where: {
      id: inviteId,
      kind: "INVITE",
      senderId: person.id,
      recipientId: viewerId,
    },
    select: { inviteStatus: true, inviteAt: true, createdAt: true },
  });
  if (!invite) throw new MessageError("Convite não encontrado.", 404);
  if (invite.inviteStatus !== "PENDING") {
    throw new MessageError("Este convite já foi respondido.", 409);
  }
  if (inviteDeadline({ at: invite.inviteAt, sentAt: invite.createdAt }) < new Date()) {
    throw new MessageError("Este convite já passou.", 410);
  }

  const status = accept ? "ACCEPTED" : "DECLINED";
  const result = await prisma.$transaction(async (tx) => {
    // só responde quem chegou primeiro: dois cliques não viram duas respostas
    const { count } = await tx.message.updateMany({
      where: { id: inviteId, inviteStatus: "PENDING" },
      data: { inviteStatus: status },
    });
    if (count === 0) {
      throw new MessageError("Este convite já foi respondido.", 409);
    }

    const reply = await insertMessage(tx, viewerId, person.id, {
      kind: "INVITE_REPLY",
      text: "",
      inviteStatus: status,
      replyToId: inviteId,
    });
    const updated = await tx.message.findUniqueOrThrow({
      where: { id: inviteId },
      select: MESSAGE_SELECT,
    });
    return { reply, updated };
  });

  return {
    invite: toItem(result.updated, viewerId),
    reply: toItem(result.reply, viewerId),
  };
}

export type ShareableSession = {
  id: string;
  subjectName: string | null;
  durationSeconds: number;
  startedAt: string;
};

/** Sessões concluídas mais recentes, para escolher qual compartilhar. */
export async function listShareableSessions(
  userId: string,
): Promise<ShareableSession[]> {
  const rows = await prisma.studySession.findMany({
    where: { userId, status: "DONE" },
    orderBy: { startedAt: "desc" },
    take: 10,
    select: {
      id: true,
      durationSeconds: true,
      startedAt: true,
      subject: { select: { name: true } },
    },
  });
  return rows.map((row) => ({
    id: row.id,
    subjectName: row.subject?.name ?? null,
    durationSeconds: row.durationSeconds ?? 0,
    startedAt: row.startedAt.toISOString(),
  }));
}
