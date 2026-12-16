import { compare } from "bcryptjs";

import { prisma } from "@respondeaki/db";

import { HttpError } from "@/lib/api-route";
import { deleteObject } from "@/lib/storage";
import {
  AsaasError,
  asaasConfigured,
  deletePayment,
  deleteSubscription,
} from "@/server/asaas";

// ---------------------------------------------------------------------------
// Exportação (LGPD art. 18, II e V: acesso e portabilidade)
// ---------------------------------------------------------------------------

function dataUrl(contentType: string, bytes: Uint8Array): string {
  return `data:${contentType};base64,${Buffer.from(bytes).toString("base64")}`;
}

/**
 * Tudo o que a conta guarda, em JSON legível. Fica de fora só o que é segredo
 * ou controle interno (hash da senha, códigos de e-mail, epoch da sessão, ids
 * do Asaas). Fotos vão como data URL para o arquivo ser completo sozinho.
 */
export async function exportAccountData(userId: string) {
  const user = await prisma.user.findUnique({
    where: { id: userId },
    select: {
      handle: true,
      name: true,
      email: true,
      emailVerified: true,
      image: true,
      bio: true,
      instagram: true,
      timezone: true,
      role: true,
      reputation: true,
      premiumUntil: true,
      premiumTrialUsedAt: true,
      createdAt: true,
      updatedAt: true,
      passwordHash: true,
      institution: { select: { name: true } },
      course: { select: { name: true } },
    },
  });
  if (!user) throw new HttpError("Conta não encontrada.", 404);

  const subject = { select: { name: true } } as const;
  const person = { select: { handle: true, name: true } } as const;

  const [
    documents,
    documentLikes,
    documentSaves,
    studySessions,
    studyGoals,
    enrollments,
    agendaItems,
    studyBlocks,
    lessonProgress,
    flashcards,
    highlights,
    feedPosts,
    feedComments,
    feedLikes,
    following,
    followers,
    groupMemberships,
    groupMessages,
    messages,
    feedbacks,
    reports,
    premiumSubscriptions,
    premiumPayments,
  ] = await Promise.all([
    prisma.document.findMany({
      where: { authorId: userId },
      orderBy: { createdAt: "asc" },
      select: {
        id: true,
        title: true,
        description: true,
        type: true,
        status: true,
        fileSize: true,
        pageCount: true,
        downloads: true,
        likesCount: true,
        views: true,
        createdAt: true,
        deletedAt: true,
        subject,
      },
    }),
    prisma.documentLike.findMany({
      where: { userId },
      select: { createdAt: true, document: { select: { id: true, title: true } } },
    }),
    prisma.documentSave.findMany({
      where: { userId },
      select: { createdAt: true, document: { select: { id: true, title: true } } },
    }),
    prisma.studySession.findMany({
      where: { userId },
      orderBy: { startedAt: "asc" },
      select: {
        status: true,
        mode: true,
        startedAt: true,
        endedAt: true,
        pausedSeconds: true,
        durationSeconds: true,
        note: true,
        visibility: true,
        subject,
      },
    }),
    prisma.studyGoal.findMany({
      where: { userId },
      select: { weeklyMinutes: true, createdAt: true, subject },
    }),
    prisma.enrollment.findMany({
      where: { userId },
      select: {
        term: true,
        createdAt: true,
        subject,
        slots: {
          select: { weekday: true, startTime: true, endTime: true, room: true },
        },
      },
    }),
    prisma.agendaItem.findMany({
      where: { userId },
      orderBy: { date: "asc" },
      select: {
        kind: true,
        title: true,
        date: true,
        time: true,
        notes: true,
        doneAt: true,
        createdAt: true,
        subject,
      },
    }),
    prisma.studyBlock.findMany({
      where: { userId },
      select: { weekday: true, startTime: true, endTime: true, topic: true, subject },
    }),
    prisma.lessonProgress.findMany({
      where: { userId },
      select: { courseSlug: true, lessonSlug: true, completedAt: true },
    }),
    prisma.flashcardProgress.findMany({
      where: { userId },
      select: {
        courseSlug: true,
        cardId: true,
        intervalDays: true,
        reps: true,
        lapses: true,
        dueAt: true,
        reviewedAt: true,
      },
    }),
    prisma.profileHighlight.findMany({
      where: { userId },
      orderBy: { createdAt: "asc" },
      select: { kind: true, caption: true, contentType: true, bytes: true, createdAt: true },
    }),
    prisma.feedPost.findMany({
      where: { authorId: userId },
      orderBy: { createdAt: "asc" },
      select: {
        id: true,
        kind: true,
        text: true,
        createdAt: true,
        photo: { select: { contentType: true, bytes: true } },
        _count: { select: { likes: true, comments: true } },
      },
    }),
    prisma.feedComment.findMany({
      where: { authorId: userId },
      orderBy: { createdAt: "asc" },
      select: { postId: true, text: true, createdAt: true },
    }),
    prisma.feedLike.findMany({
      where: { userId },
      select: { postId: true, createdAt: true },
    }),
    prisma.follow.findMany({
      where: { followerId: userId },
      select: { createdAt: true, following: person },
    }),
    prisma.follow.findMany({
      where: { followingId: userId },
      select: { createdAt: true, follower: person },
    }),
    prisma.studyGroupMember.findMany({
      where: { userId },
      select: {
        role: true,
        shareStudyTime: true,
        joinedAt: true,
        group: { select: { name: true, description: true } },
      },
    }),
    prisma.studyGroupMessage.findMany({
      where: { authorId: userId },
      orderBy: { createdAt: "asc" },
      select: { text: true, createdAt: true, group: { select: { name: true } } },
    }),
    prisma.message.findMany({
      where: { OR: [{ senderId: userId }, { recipientId: userId }] },
      orderBy: { createdAt: "asc" },
      select: {
        kind: true,
        text: true,
        createdAt: true,
        readAt: true,
        inviteAt: true,
        inviteStatus: true,
        sender: person,
        recipient: person,
      },
    }),
    prisma.feedback.findMany({
      where: { userId },
      select: { rating: true, category: true, message: true, page: true, createdAt: true },
    }),
    prisma.report.findMany({
      where: { reporterId: userId },
      select: {
        targetType: true,
        reason: true,
        details: true,
        status: true,
        createdAt: true,
      },
    }),
    prisma.premiumSubscription.findMany({
      where: { userId },
      select: {
        plan: true,
        amountCents: true,
        totalPayments: true,
        status: true,
        createdAt: true,
      },
    }),
    prisma.premiumPayment.findMany({
      where: { userId },
      orderBy: { createdAt: "asc" },
      select: {
        plan: true,
        amountCents: true,
        months: true,
        status: true,
        dueDate: true,
        paidAt: true,
        createdAt: true,
      },
    }),
  ]);

  const { passwordHash, institution, course, ...profile } = user;

  return {
    exportedAt: new Date().toISOString(),
    format: "Fokar — exportação dos dados da conta (LGPD, art. 18)",
    account: {
      ...profile,
      institution: institution?.name ?? null,
      course: course?.name ?? null,
      hasPassword: Boolean(passwordHash),
    },
    library: { documents, likes: documentLikes, saved: documentSaves },
    study: {
      sessions: studySessions,
      weeklyGoals: studyGoals,
      enrollments,
      agenda: agendaItems,
      schedule: studyBlocks,
      lessonsCompleted: lessonProgress,
      flashcards,
    },
    social: {
      profileHighlights: highlights.map(({ bytes, contentType, ...item }) => ({
        ...item,
        image: dataUrl(contentType, bytes),
      })),
      feedPosts: feedPosts.map(({ photo, _count, ...post }) => ({
        ...post,
        likes: _count.likes,
        comments: _count.comments,
        photo: photo ? dataUrl(photo.contentType, photo.bytes) : null,
      })),
      feedComments,
      feedLikes,
      following: following.map((item) => ({ ...item.following, since: item.createdAt })),
      followers: followers.map((item) => ({ ...item.follower, since: item.createdAt })),
      groups: groupMemberships,
      groupMessages,
      directMessages: messages,
    },
    feedbacks,
    reports,
    premium: { subscriptions: premiumSubscriptions, payments: premiumPayments },
  };
}

// ---------------------------------------------------------------------------
// Exclusão (LGPD art. 18, VI)
// ---------------------------------------------------------------------------

/** O que a tela de exclusão precisa mostrar antes de a pessoa confirmar. */
export async function getAccountDeletionInfo(userId: string) {
  const [user, documents, activeSubscription, storeSub] = await Promise.all([
    prisma.user.findUnique({
      where: { id: userId },
      select: { passwordHash: true, premiumUntil: true },
    }),
    prisma.document.count({ where: { authorId: userId, deletedAt: null } }),
    prisma.premiumSubscription.count({ where: { userId, status: "ACTIVE" } }),
    prisma.storeSubscription.findFirst({
      where: { userId, status: "ACTIVE", expiresAt: { gt: new Date() } },
      select: { store: true },
    }),
  ]);
  const premiumUntil =
    user?.premiumUntil && user.premiumUntil > new Date() ? user.premiumUntil : null;
  return {
    hasPassword: Boolean(user?.passwordHash),
    premiumUntil: premiumUntil?.toISOString() ?? null,
    activeSubscription: activeSubscription > 0,
    activeStoreSubscription: storeSub?.store ?? null,
    documents,
  };
}

export type DeleteAccountInput = { password?: string; handle?: string };

/**
 * A própria pessoa apaga a conta: confirma com a senha (ou o @, para quem
 * entrou pelo Google) e segue para `purgeAccount`.
 */
export async function deleteAccount(
  userId: string,
  input: DeleteAccountInput,
): Promise<void> {
  const user = await prisma.user.findUnique({
    where: { id: userId },
    select: { handle: true, passwordHash: true, role: true },
  });
  if (!user) throw new HttpError("Conta não encontrada.", 404);

  if (user.role === "ADMIN") {
    const admins = await prisma.user.count({ where: { role: "ADMIN" } });
    if (admins <= 1) {
      throw new HttpError("O site precisa de pelo menos um administrador.", 409);
    }
  }

  if (user.passwordHash) {
    const ok = input.password ? await compare(input.password, user.passwordHash) : false;
    if (!ok) throw new HttpError("Senha incorreta.", 403);
  } else {
    const typed = (input.handle ?? "").trim().replace(/^@/, "").toLowerCase();
    if (typed !== user.handle.toLowerCase()) {
      throw new HttpError(`Digite @${user.handle} para confirmar.`, 403);
    }
  }

  await purgeAccount(userId);
}

/**
 * Apaga a conta e tudo o que é dela — pela própria pessoa ou por um admin.
 *
 * 1. cancela no Asaas a assinatura ativa e as cobranças em aberto — se isso
 *    falhar, nada é apagado, senão a pessoa seguiria sendo cobrada sem conta;
 * 2. numa transação: passa os grupos com outros membros para o membro mais
 *    antigo, apaga os materiais (o `Document.author` não tem cascade) e a
 *    conta — o resto vai junto pelo `onDelete: Cascade` do schema;
 * 3. só depois do commit apaga os PDFs e miniaturas do storage.
 *
 * Os registros de pagamento continuam no Asaas, pelo prazo da lei (ver a
 * política de privacidade, seção 7). A sessão cai sozinha: o callback `jwt`
 * derruba o token quando a conta não existe mais.
 */
export async function purgeAccount(userId: string): Promise<void> {
  await cancelOpenCharges(userId);

  const documents = await prisma.document.findMany({
    where: { authorId: userId },
    select: { fileKey: true, thumbnailKey: true },
  });

  await prisma.$transaction(async (tx) => {
    const ownedGroups = await tx.studyGroup.findMany({
      where: { ownerId: userId },
      select: {
        id: true,
        members: {
          where: { userId: { not: userId } },
          orderBy: { joinedAt: "asc" },
          take: 1,
          select: { userId: true },
        },
      },
    });
    for (const group of ownedGroups) {
      const heir = group.members[0];
      // grupo só com a própria pessoa: some junto pelo cascade
      if (!heir) continue;
      await tx.studyGroup.update({ where: { id: group.id }, data: { ownerId: heir.userId } });
      await tx.studyGroupMember.update({
        where: { groupId_userId: { groupId: group.id, userId: heir.userId } },
        data: { role: "OWNER" },
      });
    }

    // denúncias contra a pessoa não têm FK (alvo polimórfico)
    await tx.report.deleteMany({ where: { targetType: "USER", targetId: userId } });
    await tx.document.deleteMany({ where: { authorId: userId } });
    await tx.user.delete({ where: { id: userId } });
  });

  const keys = documents.flatMap((doc) =>
    doc.thumbnailKey ? [doc.fileKey, doc.thumbnailKey] : [doc.fileKey],
  );
  // `deleteObject` já engole erro; um arquivo que falhar fica órfão, sem dono
  await Promise.all(keys.map((key) => deleteObject(key)));
}

/** Cancela no Asaas o que ainda geraria cobrança. 404 = já não existe lá. */
export async function cancelOpenCharges(userId: string): Promise<void> {
  const [subscriptions, payments] = await Promise.all([
    prisma.premiumSubscription.findMany({
      where: { userId, status: "ACTIVE" },
      select: { asaasSubscriptionId: true },
    }),
    prisma.premiumPayment.findMany({
      // as mensalidades em aberto saem junto com a assinatura
      where: { userId, status: "PENDING", subscriptionId: null },
      select: { asaasPaymentId: true },
    }),
  ]);
  if (subscriptions.length === 0 && payments.length === 0) return;

  if (!asaasConfigured()) {
    throw new HttpError(
      "Não foi possível cancelar sua assinatura agora. Tente de novo mais tarde ou fale com a gente.",
      503,
    );
  }

  const tolerate404 = (error: unknown): void => {
    if (error instanceof AsaasError && error.status === 404) return;
    throw error;
  };

  // a assinatura é o que cobraria de novo todo mês: se não der para cancelar,
  // a conta fica
  try {
    for (const sub of subscriptions) {
      await deleteSubscription(sub.asaasSubscriptionId).catch(tolerate404);
    }
  } catch (error) {
    console.error("[account/delete] falha ao cancelar a assinatura no Asaas", error);
    throw new HttpError(
      "Não foi possível cancelar sua assinatura agora. Tente de novo mais tarde ou fale com a gente.",
      502,
    );
  }

  // cobrança avulsa em aberto não se repete; remover é cortesia (pode já ter
  // sido paga ou removida lá), então uma falha só fica no log
  for (const payment of payments) {
    await deletePayment(payment.asaasPaymentId).catch((error: unknown) => {
      if (error instanceof AsaasError && error.status === 404) return;
      console.warn("[account/delete] cobrança não removida no Asaas", payment.asaasPaymentId, error);
    });
  }
}
