import { prisma, type AppStore, type StoreSubscriptionStatus } from "@respondeaki/db";

import { entitlementId, getSubscriber } from "@/server/revenuecat";

function parseIsoDate(value: string | null | undefined): Date | null {
  if (!value) return null;
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? null : date;
}

function mapStore(store: string): AppStore | null {
  if (store === "app_store") return "APP_STORE";
  if (store === "play_store") return "PLAY_STORE";
  return null;
}

/**
 * Calcula o novo `User.premiumUntil` ao sincronizar com o RevenueCat.
 * - Estende o acesso se a loja tiver vencimento posterior ao atual.
 * - Só reduz ou remove o premium quando `current` veio exatamente da loja
 *   (`current === prevStoreMax`) e houve reembolso/revogação.
 * - Premium somado por Asaas, admin ou teste grátis nunca é reduzido.
 */
export function nextPremiumUntil({
  current,
  prevStoreMax,
  storeUntil,
  now = new Date(),
}: {
  current: Date | null;
  prevStoreMax: Date | null;
  storeUntil: Date | null;
  now?: Date;
}): Date | null {
  if (storeUntil && storeUntil > now && (!current || storeUntil > current)) {
    return storeUntil;
  }

  if (
    current &&
    prevStoreMax &&
    current.getTime() === prevStoreMax.getTime() &&
    (!storeUntil || storeUntil < current)
  ) {
    return storeUntil && storeUntil > now ? storeUntil : null;
  }

  return current;
}

/**
 * Lê os dados do assinante no RevenueCat e espelha em `StoreSubscription`,
 * atualizando `User.premiumUntil` de forma idempotente.
 */
export async function syncStoreSubscriptions(
  userId: string,
): Promise<{ premiumUntil: Date | null }> {
  const subscriber = await getSubscriber(userId);
  const now = new Date();
  const ent = subscriber.entitlements[entitlementId()];
  const storeUntil = parseIsoDate(ent?.expires_date);

  return prisma.$transaction(async (tx) => {
    const user = await tx.user.findUnique({
      where: { id: userId },
      select: { premiumUntil: true },
    });
    if (!user) return { premiumUntil: null };

    const existing = await tx.storeSubscription.findMany({
      where: { userId, status: { not: "REFUNDED" }, expiresAt: { not: null } },
      select: { expiresAt: true },
    });
    let prevStoreMax: Date | null = null;
    for (const row of existing) {
      if (row.expiresAt && (!prevStoreMax || row.expiresAt > prevStoreMax)) {
        prevStoreMax = row.expiresAt;
      }
    }

    for (const [productId, sub] of Object.entries(subscriber.subscriptions)) {
      const store = mapStore(sub.store);
      if (!store) continue;

      const expiresAt = parseIsoDate(sub.expires_date);
      const refundedAt = parseIsoDate(sub.refunded_at);
      let status: StoreSubscriptionStatus = "ACTIVE";
      if (refundedAt) status = "REFUNDED";
      else if (expiresAt && expiresAt < now) status = "EXPIRED";

      const willRenew = !sub.unsubscribe_detected_at;
      const billingIssue = Boolean(sub.billing_issues_detected_at);

      await tx.storeSubscription.upsert({
        where: { userId_productId: { userId, productId } },
        create: {
          userId,
          store,
          productId,
          status,
          expiresAt,
          willRenew,
          billingIssue,
          isSandbox: Boolean(sub.is_sandbox),
          refundedAt,
        },
        update: {
          store,
          status,
          expiresAt,
          willRenew,
          billingIssue,
          isSandbox: Boolean(sub.is_sandbox),
          refundedAt,
        },
      });
    }

    const updated = nextPremiumUntil({
      current: user.premiumUntil,
      prevStoreMax,
      storeUntil,
      now,
    });

    if ((updated?.getTime() ?? null) !== (user.premiumUntil?.getTime() ?? null)) {
      await tx.user.update({
        where: { id: userId },
        data: { premiumUntil: updated },
      });
    }

    return { premiumUntil: updated };
  });
}

/** Assinatura ativa feita pela App Store ou Google Play. */
export function activeStoreSubscription(userId: string) {
  return prisma.storeSubscription.findFirst({
    where: {
      userId,
      status: "ACTIVE",
      expiresAt: { gt: new Date() },
    },
    orderBy: { expiresAt: "desc" },
    select: {
      store: true,
      productId: true,
      willRenew: true,
      expiresAt: true,
    },
  });
}
