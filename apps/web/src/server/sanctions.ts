import type { SanctionDuration, SanctionInput } from "@respondeaki/core";
import { prisma } from "@respondeaki/db";

import { HttpError } from "@/lib/api-route";
import type { SessionUser } from "@/lib/session";
import { purgeAccount } from "@/server/account-data";
import {
  formatSanctionUntil,
  isPermanent,
  PERMANENT_YEARS,
  publishBlockMessage,
} from "@/server/publish-guard";

export { formatSanctionUntil, isPermanent, publishBlockMessage };

const active = (until: Date | null | undefined) =>
  until && until.getTime() > Date.now() ? until : null;

// ---------------------------------------------------------------------------
// Estado da sanção de quem está usando o site
// ---------------------------------------------------------------------------

/** Igual a `publishBlockMessage`, mas lança `HttpError` 403. */
export async function assertCanPublish(userId: string): Promise<void> {
  const message = await publishBlockMessage(userId);
  if (message) throw new HttpError(message, 403);
}

// ---------------------------------------------------------------------------
// Quem pode agir sobre quem
// ---------------------------------------------------------------------------

type Role = "USER" | "MODERATOR" | "ADMIN";

/**
 * Moderador age só sobre usuários comuns; admin, sobre usuários e
 * moderadores. Ninguém age sobre admin nem sobre si mesmo por aqui.
 */
export function canModerate(actor: { id: string; role: Role }, target: { id: string; role: Role }) {
  if (actor.id === target.id) return false;
  if (target.role === "ADMIN") return false;
  if (target.role === "MODERATOR") return actor.role === "ADMIN";
  return actor.role === "MODERATOR" || actor.role === "ADMIN";
}

async function loadTarget(actor: SessionUser, targetId: string) {
  const target = await prisma.user.findUnique({
    where: { id: targetId },
    select: { id: true, handle: true, role: true },
  });
  if (!target) throw new HttpError("Conta não encontrada.", 404);
  if (!canModerate(actor, target)) {
    throw new HttpError("Você não pode aplicar ações da moderação nesta conta.", 403);
  }
  return target;
}

// ---------------------------------------------------------------------------
// Silenciar e restringir
// ---------------------------------------------------------------------------

const DURATION_MS: Record<Exclude<SanctionDuration, "permanent">, number> = {
  "1h": 60 * 60_000,
  "24h": 24 * 60 * 60_000,
  "7d": 7 * 24 * 60 * 60_000,
  "30d": 30 * 24 * 60 * 60_000,
};

function untilFor(duration: SanctionDuration): Date {
  if (duration === "permanent") {
    const until = new Date();
    until.setFullYear(until.getFullYear() + PERMANENT_YEARS);
    return until;
  }
  return new Date(Date.now() + DURATION_MS[duration]);
}

export async function applySanction(actor: SessionUser, targetId: string, input: SanctionInput) {
  const target = await loadTarget(actor, targetId);
  const until = untilFor(input.duration);

  await prisma.$transaction([
    prisma.user.update({
      where: { id: target.id },
      data:
        input.kind === "mute"
          ? { mutedUntil: until, sanctionReason: input.reason }
          : {
              restrictedUntil: until,
              sanctionReason: input.reason,
              // derruba as sessões abertas: ao entrar de novo, cai na tela da restrição
              sessionEpoch: { increment: 1 },
            },
    }),
    prisma.moderationLog.create({
      data: {
        actorId: actor.id,
        targetId: target.id,
        targetHandle: target.handle,
        action: input.kind === "mute" ? "MUTE" : "RESTRICT",
        until,
        reason: input.reason,
      },
    }),
  ]);
}

export async function liftSanction(actor: SessionUser, targetId: string, kind: "mute" | "restrict") {
  const target = await loadTarget(actor, targetId);
  const current = await prisma.user.findUnique({
    where: { id: target.id },
    select: { mutedUntil: true, restrictedUntil: true },
  });
  const other = kind === "mute" ? active(current?.restrictedUntil) : active(current?.mutedUntil);

  await prisma.$transaction([
    prisma.user.update({
      where: { id: target.id },
      data: {
        ...(kind === "mute" ? { mutedUntil: null } : { restrictedUntil: null }),
        // o motivo só fica enquanto houver alguma sanção
        ...(other ? {} : { sanctionReason: null }),
      },
    }),
    prisma.moderationLog.create({
      data: {
        actorId: actor.id,
        targetId: target.id,
        targetHandle: target.handle,
        action: kind === "mute" ? "UNMUTE" : "UNRESTRICT",
      },
    }),
  ]);
}

// ---------------------------------------------------------------------------
// Exclusão de conta: moderador pede, admin decide (ou exclui direto)
// ---------------------------------------------------------------------------

export async function requestAccountDeletion(actor: SessionUser, targetId: string, reason: string) {
  const target = await loadTarget(actor, targetId);
  const open = await prisma.accountDeletionRequest.findFirst({
    where: { targetId: target.id, status: "OPEN" },
    select: { id: true },
  });
  if (open) throw new HttpError("Já existe um pedido de exclusão aberto para esta conta.", 409);

  await prisma.$transaction([
    prisma.accountDeletionRequest.create({
      data: { targetId: target.id, requestedById: actor.id, reason },
    }),
    prisma.moderationLog.create({
      data: {
        actorId: actor.id,
        targetId: target.id,
        targetHandle: target.handle,
        action: "DELETE_REQUEST",
        reason,
      },
    }),
  ]);
}

/** Só admin. Apaga a conta como na exclusão pelo perfil e registra no histórico. */
export async function deleteAccountByModeration(actor: SessionUser, targetId: string, reason: string) {
  if (actor.role !== "ADMIN") {
    throw new HttpError("Só administradores excluem contas. Abra um pedido de exclusão.", 403);
  }
  const target = await loadTarget(actor, targetId);
  // o registro vem antes: depois da exclusão a conta não existe mais
  await prisma.moderationLog.create({
    data: {
      actorId: actor.id,
      targetId: target.id,
      targetHandle: target.handle,
      action: "DELETE",
      reason,
    },
  });
  await purgeAccount(target.id);
}

export async function decideDeletionRequest(actor: SessionUser, requestId: string, approve: boolean) {
  if (actor.role !== "ADMIN") throw new HttpError("Só administradores decidem.", 403);
  const request = await prisma.accountDeletionRequest.findUnique({
    where: { id: requestId },
    select: { id: true, status: true, targetId: true, reason: true },
  });
  if (!request || request.status !== "OPEN") {
    throw new HttpError("Pedido não encontrado ou já decidido.", 404);
  }

  if (approve) {
    // o pedido some junto com a conta (cascade); o histórico guarda a decisão
    await deleteAccountByModeration(actor, request.targetId, request.reason);
    return;
  }

  const target = await loadTarget(actor, request.targetId);
  await prisma.$transaction([
    prisma.accountDeletionRequest.update({
      where: { id: request.id },
      data: { status: "REJECTED", resolvedById: actor.id, resolvedAt: new Date() },
    }),
    prisma.moderationLog.create({
      data: {
        actorId: actor.id,
        targetId: target.id,
        targetHandle: target.handle,
        action: "DELETE_REJECT",
      },
    }),
  ]);
}

// ---------------------------------------------------------------------------
// Leituras para as telas da moderação
// ---------------------------------------------------------------------------

export type DeletionRequestEntry = {
  id: string;
  reason: string;
  createdAt: string;
  requestedBy: string | null;
  target: { id: string; handle: string; name: string };
};

export async function listOpenDeletionRequests(): Promise<DeletionRequestEntry[]> {
  const rows = await prisma.accountDeletionRequest.findMany({
    where: { status: "OPEN" },
    orderBy: { createdAt: "asc" },
    select: {
      id: true,
      reason: true,
      createdAt: true,
      requestedBy: { select: { handle: true } },
      target: { select: { id: true, handle: true, name: true } },
    },
  });
  return rows.map((row) => ({
    id: row.id,
    reason: row.reason,
    createdAt: row.createdAt.toISOString(),
    requestedBy: row.requestedBy?.handle ?? null,
    target: row.target,
  }));
}

export function countOpenDeletionRequests(): Promise<number> {
  return prisma.accountDeletionRequest.count({ where: { status: "OPEN" } });
}

const ACTION_LABELS: Record<string, string> = {
  MUTE: "silenciou",
  UNMUTE: "retirou o silêncio de",
  RESTRICT: "restringiu",
  UNRESTRICT: "retirou a restrição de",
  DELETE: "excluiu",
  DELETE_REQUEST: "pediu a exclusão de",
  DELETE_REJECT: "recusou a exclusão de",
};

export function moderationActionLabel(action: string): string {
  return ACTION_LABELS[action] ?? action;
}

/**
 * O que um moderador vê no perfil de alguém: papel, sanções em vigor, pedido
 * de exclusão aberto e as últimas ações. `null` se o visitante não modera.
 */
export async function getModerationPanel(viewer: SessionUser | null, handle: string) {
  if (!viewer || (viewer.role !== "MODERATOR" && viewer.role !== "ADMIN")) return null;

  const target = await prisma.user.findUnique({
    where: { handle },
    select: {
      id: true,
      handle: true,
      role: true,
      mutedUntil: true,
      restrictedUntil: true,
      sanctionReason: true,
      deletionRequests: {
        where: { status: "OPEN" },
        take: 1,
        select: { id: true, reason: true, requestedBy: { select: { handle: true } } },
      },
    },
  });
  if (!target || !canModerate(viewer, target)) return null;

  const logs = await prisma.moderationLog.findMany({
    where: { targetId: target.id },
    orderBy: { createdAt: "desc" },
    take: 5,
    select: {
      action: true,
      until: true,
      reason: true,
      createdAt: true,
      actor: { select: { handle: true } },
    },
  });

  const mutedUntil = active(target.mutedUntil);
  const restrictedUntil = active(target.restrictedUntil);
  const request = target.deletionRequests[0];

  return {
    targetId: target.id,
    handle: target.handle,
    isAdminViewer: viewer.role === "ADMIN",
    mutedUntil: mutedUntil ? formatSanctionUntil(mutedUntil) : null,
    restrictedUntil: restrictedUntil ? formatSanctionUntil(restrictedUntil) : null,
    reason: mutedUntil || restrictedUntil ? target.sanctionReason : null,
    openRequest: request
      ? { id: request.id, reason: request.reason, by: request.requestedBy?.handle ?? null }
      : null,
    logs: logs.map((log) => ({
      text: `@${log.actor?.handle ?? "alguém"} ${moderationActionLabel(log.action)} @${target.handle}`,
      until: log.until ? formatSanctionUntil(log.until) : null,
      reason: log.reason,
      createdAt: log.createdAt.toISOString(),
    })),
  };
}

export type ModerationPanel = NonNullable<Awaited<ReturnType<typeof getModerationPanel>>>;
