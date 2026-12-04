import { randomBytes } from "node:crypto";

import {
  MAX_GROUP_MEMBERS,
  MAX_GROUPS_PER_USER,
  type CreateGroupInput,
  type UpdateGroupInput,
} from "@respondeaki/core";
import { prisma } from "@respondeaki/db";

import { HttpError } from "@/lib/api-route";
import { getAvatarUrls } from "@/server/avatars";

const ALPHABET = "ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz23456789";

/** Código de convite de 10 letras, sem caracteres que se confundem (0/O, 1/l). */
function newInviteCode(): string {
  const bytes = randomBytes(10);
  return [...bytes].map((byte) => ALPHABET[byte % ALPHABET.length]).join("");
}

export type GroupSummary = {
  id: string;
  name: string;
  description: string | null;
  subjectName: string | null;
  memberCount: number;
  role: "OWNER" | "MEMBER";
};

export async function listMyGroups(userId: string): Promise<GroupSummary[]> {
  const rows = await prisma.studyGroupMember.findMany({
    where: { userId },
    orderBy: { joinedAt: "desc" },
    select: {
      role: true,
      group: {
        select: {
          id: true,
          name: true,
          description: true,
          subject: { select: { name: true } },
          _count: { select: { members: true } },
        },
      },
    },
  });
  return rows.map(({ role, group }) => ({
    id: group.id,
    name: group.name,
    description: group.description,
    subjectName: group.subject?.name ?? null,
    memberCount: group._count.members,
    role,
  }));
}

async function assertCanJoinMore(userId: string) {
  const count = await prisma.studyGroupMember.count({ where: { userId } });
  if (count >= MAX_GROUPS_PER_USER) {
    throw new HttpError(`Você já está em ${MAX_GROUPS_PER_USER} grupos. Saia de algum para entrar em outro.`, 422);
  }
}

async function assertSubject(subjectId: string | null | undefined) {
  if (!subjectId) return;
  const subject = await prisma.subject.findUnique({ where: { id: subjectId }, select: { id: true } });
  if (!subject) throw new HttpError("Matéria não encontrada.", 404);
}

export async function createGroup(userId: string, input: CreateGroupInput) {
  await Promise.all([assertCanJoinMore(userId), assertSubject(input.subjectId)]);
  const group = await prisma.studyGroup.create({
    data: {
      name: input.name,
      description: input.description || null,
      subjectId: input.subjectId ?? null,
      ownerId: userId,
      inviteCode: newInviteCode(),
      members: { create: { userId, role: "OWNER" } },
    },
    select: { id: true },
  });
  return group;
}

async function membership(groupId: string, userId: string) {
  return prisma.studyGroupMember.findUnique({
    where: { groupId_userId: { groupId, userId } },
    select: { role: true, shareStudyTime: true },
  });
}

async function assertOwner(groupId: string, userId: string) {
  const member = await membership(groupId, userId);
  if (!member) throw new HttpError("Grupo não encontrado.", 404);
  if (member.role !== "OWNER") throw new HttpError("Só quem criou o grupo pode fazer isso.", 403);
}

export type GroupMemberEntry = {
  id: string;
  name: string;
  handle: string;
  avatarUrl: string | null;
  role: "OWNER" | "MEMBER";
  shareStudyTime: boolean;
  /** segundos nos últimos 7 dias; null quando a pessoa não compartilha */
  weekSeconds: number | null;
  studyingNow: boolean;
};

export type GroupMessageEntry = {
  id: string;
  text: string;
  createdAt: string;
  author: { id: string; name: string; handle: string };
};

export type GroupDetail = {
  id: string;
  name: string;
  description: string | null;
  subjectId: string | null;
  subjectName: string | null;
  inviteCode: string;
  createdAt: string;
  me: { role: "OWNER" | "MEMBER"; shareStudyTime: boolean };
  members: GroupMemberEntry[];
  messages: GroupMessageEntry[];
};

/** Detalhes do grupo, só para quem é membro (senão: null, como se não existisse). */
export async function getGroupForMember(groupId: string, userId: string): Promise<GroupDetail | null> {
  const me = await membership(groupId, userId);
  if (!me) return null;

  const since = new Date(Date.now() - 7 * 86_400_000);
  const group = await prisma.studyGroup.findUnique({
    where: { id: groupId },
    select: {
      id: true,
      name: true,
      description: true,
      subjectId: true,
      inviteCode: true,
      createdAt: true,
      subject: { select: { name: true } },
      members: {
        orderBy: { joinedAt: "asc" },
        select: {
          role: true,
          shareStudyTime: true,
          user: { select: { id: true, name: true, handle: true } },
        },
      },
      messages: {
        orderBy: { createdAt: "desc" },
        take: 60,
        select: {
          id: true,
          text: true,
          createdAt: true,
          author: { select: { id: true, name: true, handle: true } },
        },
      },
    },
  });
  if (!group) return null;

  const sharing = group.members.filter((member) => member.shareStudyTime).map((member) => member.user.id);
  const [totals, running, avatars] = await Promise.all([
    prisma.studySession.groupBy({
      by: ["userId"],
      where: { userId: { in: sharing }, status: "DONE", startedAt: { gte: since } },
      _sum: { durationSeconds: true },
    }),
    prisma.studySession.findMany({
      where: { userId: { in: sharing }, status: "RUNNING" },
      select: { userId: true },
    }),
    getAvatarUrls(group.members.map((member) => member.user.id)),
  ]);
  const seconds = new Map(totals.map((row) => [row.userId, row._sum.durationSeconds ?? 0]));
  const studying = new Set(running.map((row) => row.userId));

  const members: GroupMemberEntry[] = group.members.map((member) => ({
    id: member.user.id,
    name: member.user.name,
    handle: member.user.handle,
    avatarUrl: avatars.get(member.user.id) ?? null,
    role: member.role,
    shareStudyTime: member.shareStudyTime,
    weekSeconds: member.shareStudyTime ? (seconds.get(member.user.id) ?? 0) : null,
    studyingNow: member.shareStudyTime && studying.has(member.user.id),
  }));
  members.sort((a, b) => (b.weekSeconds ?? -1) - (a.weekSeconds ?? -1));

  return {
    id: group.id,
    name: group.name,
    description: group.description,
    subjectId: group.subjectId,
    subjectName: group.subject?.name ?? null,
    inviteCode: group.inviteCode,
    createdAt: group.createdAt.toISOString(),
    me,
    members,
    messages: group.messages.reverse().map((message) => ({
      ...message,
      createdAt: message.createdAt.toISOString(),
    })),
  };
}

export type GroupInvite = {
  id: string;
  name: string;
  description: string | null;
  subjectName: string | null;
  ownerName: string;
  memberCount: number;
  isMember: boolean;
};

export async function getGroupByInvite(code: string, userId: string): Promise<GroupInvite | null> {
  const group = await prisma.studyGroup.findUnique({
    where: { inviteCode: code },
    select: {
      id: true,
      name: true,
      description: true,
      subject: { select: { name: true } },
      owner: { select: { name: true } },
      _count: { select: { members: true } },
      members: { where: { userId }, select: { userId: true } },
    },
  });
  if (!group) return null;
  return {
    id: group.id,
    name: group.name,
    description: group.description,
    subjectName: group.subject?.name ?? null,
    ownerName: group.owner.name,
    memberCount: group._count.members,
    isMember: group.members.length > 0,
  };
}

export async function joinGroup(userId: string, code: string) {
  const group = await prisma.studyGroup.findUnique({
    where: { inviteCode: code },
    select: { id: true, _count: { select: { members: true } } },
  });
  if (!group) throw new HttpError("Convite inválido ou trocado. Peça um link novo.", 404);
  if (await membership(group.id, userId)) return { id: group.id };
  if (group._count.members >= MAX_GROUP_MEMBERS) {
    throw new HttpError(`O grupo já tem ${MAX_GROUP_MEMBERS} pessoas, o máximo.`, 422);
  }
  await assertCanJoinMore(userId);
  await prisma.studyGroupMember.create({ data: { groupId: group.id, userId } });
  return { id: group.id };
}

/**
 * Sai do grupo. Se quem sai é o dono, o membro mais antigo vira dono; se não
 * sobra ninguém, o grupo é apagado.
 */
export async function leaveGroup(userId: string, groupId: string) {
  const me = await membership(groupId, userId);
  if (!me) throw new HttpError("Você não está nesse grupo.", 404);

  await prisma.$transaction(async (tx) => {
    await tx.studyGroupMember.delete({ where: { groupId_userId: { groupId, userId } } });
    if (me.role !== "OWNER") return;
    const next = await tx.studyGroupMember.findFirst({
      where: { groupId },
      orderBy: { joinedAt: "asc" },
      select: { userId: true },
    });
    if (!next) {
      await tx.studyGroup.delete({ where: { id: groupId } });
      return;
    }
    await tx.studyGroupMember.update({
      where: { groupId_userId: { groupId, userId: next.userId } },
      data: { role: "OWNER" },
    });
    await tx.studyGroup.update({ where: { id: groupId }, data: { ownerId: next.userId } });
  });
}

export async function removeMember(ownerId: string, groupId: string, memberId: string) {
  await assertOwner(groupId, ownerId);
  if (memberId === ownerId) throw new HttpError("Para sair, use \"Sair do grupo\".", 422);
  const { count } = await prisma.studyGroupMember.deleteMany({ where: { groupId, userId: memberId } });
  if (count === 0) throw new HttpError("Essa pessoa não está no grupo.", 404);
}

export async function updateGroup(ownerId: string, groupId: string, input: UpdateGroupInput) {
  await assertOwner(groupId, ownerId);
  await assertSubject(input.subjectId);
  await prisma.studyGroup.update({
    where: { id: groupId },
    data: {
      ...(input.name !== undefined ? { name: input.name } : {}),
      ...(input.description !== undefined ? { description: input.description || null } : {}),
      ...(input.subjectId !== undefined ? { subjectId: input.subjectId ?? null } : {}),
    },
  });
}

export async function regenerateInvite(ownerId: string, groupId: string) {
  await assertOwner(groupId, ownerId);
  const group = await prisma.studyGroup.update({
    where: { id: groupId },
    data: { inviteCode: newInviteCode() },
    select: { inviteCode: true },
  });
  return group;
}

export async function deleteGroup(ownerId: string, groupId: string) {
  await assertOwner(groupId, ownerId);
  await prisma.studyGroup.delete({ where: { id: groupId } });
}

export async function setShareStudyTime(userId: string, groupId: string, share: boolean) {
  const { count } = await prisma.studyGroupMember.updateMany({
    where: { groupId, userId },
    data: { shareStudyTime: share },
  });
  if (count === 0) throw new HttpError("Você não está nesse grupo.", 404);
}

export async function postGroupMessage(userId: string, groupId: string, text: string) {
  if (!(await membership(groupId, userId))) throw new HttpError("Grupo não encontrado.", 404);
  const message = await prisma.studyGroupMessage.create({
    data: { groupId, authorId: userId, text },
    select: { id: true },
  });
  return message;
}

/** Apaga a mensagem: quem escreveu ou o dono do grupo. */
export async function deleteGroupMessage(userId: string, groupId: string, messageId: string) {
  const [me, message] = await Promise.all([
    membership(groupId, userId),
    prisma.studyGroupMessage.findFirst({ where: { id: messageId, groupId }, select: { authorId: true } }),
  ]);
  if (!me || !message) throw new HttpError("Mensagem não encontrada.", 404);
  if (message.authorId !== userId && me.role !== "OWNER") {
    throw new HttpError("Só quem escreveu ou o dono do grupo pode apagar.", 403);
  }
  await prisma.studyGroupMessage.delete({ where: { id: messageId } });
}
