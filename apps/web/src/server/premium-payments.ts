import type { PremiumPlanValue } from "@respondeaki/core";
import { prisma, type PremiumSubscription, type Prisma } from "@respondeaki/db";

import { HttpError } from "@/lib/api-route";
import {
  ASAAS_PAID_STATUSES,
  AsaasError,
  asaasConfigured,
  createCustomer,
  createPayment,
  createSubscription,
  getPayment,
  listSubscriptionPayments,
  updateCustomer,
  type AsaasPayment,
} from "@/server/asaas";
import { premiumUntilAfter } from "@/server/premium";

/** Dias para pagar o boleto/Pix antes de a cobrança vencer. */
const DUE_IN_DAYS = 3;
/** Mínimo que o Asaas aceita numa cobrança. */
const MIN_PRICE_CENTS = 500;
/** Quantas mensalidades tem cada assinatura. */
export const MONTHLY_PAYMENTS = 12;
export const SEMIANNUAL_PAYMENTS = 6;

const PLAN_SETUP: Record<
  PremiumPlanValue,
  { env: string; months: number; payments: number; description: string }
> = {
  MONTHLY: {
    env: "PREMIUM_PRICE_MONTHLY",
    months: 1,
    payments: MONTHLY_PAYMENTS,
    description: `Fokar Premium — assinatura mensal (${MONTHLY_PAYMENTS} meses)`,
  },
  SEMIANNUAL: {
    env: "PREMIUM_PRICE_SEMIANNUAL",
    months: 1,
    payments: SEMIANNUAL_PAYMENTS,
    description: `Fokar Premium — assinatura semestral (${SEMIANNUAL_PAYMENTS} meses)`,
  },
  SINGLE: {
    env: "PREMIUM_PRICE_SINGLE",
    months: 1,
    payments: 1,
    description: "Fokar Premium — 1 mês",
  },
  YEARLY: {
    env: "PREMIUM_PRICE_YEARLY",
    months: 12,
    payments: 1,
    description: "Fokar Premium — anual (12 meses)",
  },
};

export type PremiumOffer = {
  plan: PremiumPlanValue;
  /** valor de cada cobrança, em centavos */
  priceCents: number;
  /** meses de premium que cada cobrança paga libera */
  months: number;
  /** quantas cobranças o plano tem (12 na mensal, 6 na semestral, 1 nos outros) */
  payments: number;
};

/** Planos cobrados mês a mês por uma assinatura no Asaas. */
export function isSubscriptionPlan(plan: PremiumPlanValue): boolean {
  return PLAN_SETUP[plan].payments > 1;
}

/** "19,90" ou "19.90" → 1990. Inválido → null. */
export function parsePriceCents(value: string | undefined): number | null {
  if (!value) return null;
  const match = /^\s*(\d+)(?:[.,](\d{1,2}))?\s*$/.exec(value);
  if (!match) return null;
  const cents = Number(match[1]) * 100 + Number((match[2] ?? "0").padEnd(2, "0"));
  return Number.isSafeInteger(cents) ? cents : null;
}

/**
 * Planos à venda, com o preço de cada um lido do .env. Plano sem preço válido
 * fica de fora; sem Asaas configurado, não há nenhum.
 */
export function getPremiumOffers(): PremiumOffer[] {
  if (!asaasConfigured()) return [];
  const offers: PremiumOffer[] = [];
  for (const plan of ["MONTHLY", "SEMIANNUAL", "SINGLE", "YEARLY"] as const) {
    const setup = PLAN_SETUP[plan];
    const priceCents = parsePriceCents(process.env[setup.env]);
    if (priceCents === null || priceCents < MIN_PRICE_CENTS) {
      if (process.env[setup.env]) {
        console.error(`[premium] ${setup.env} inválido ou abaixo de R$ 5,00; plano desligado.`);
      }
      continue;
    }
    offers.push({ plan, priceCents, months: setup.months, payments: setup.payments });
  }
  return offers;
}

export function formatBRL(cents: number): string {
  return new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" }).format(cents / 100);
}

/** Data de hoje + `days` no fuso de São Paulo, no formato YYYY-MM-DD do Asaas. */
function dueDateString(days: number, now = new Date()): string {
  const later = new Date(now.getTime() + days * 24 * 60 * 60 * 1000);
  return new Intl.DateTimeFormat("en-CA", { timeZone: "America/Sao_Paulo" }).format(later);
}

/** "2026-12-09" → fim desse dia em São Paulo. */
function endOfDaySaoPaulo(date: string): Date {
  return new Date(`${date}T23:59:59-03:00`);
}

function toHttpError(error: unknown): never {
  // ex.: CPF recusado pelo Asaas — a descrição dele ajuda a pessoa
  if (error instanceof AsaasError && error.status === 400) throw new HttpError(error.message, 422);
  console.error("[premium/asaas]", error);
  throw new HttpError("Não foi possível falar com o sistema de pagamento. Tente de novo.", 502);
}

/** Cobrança ainda aberta e dentro do prazo (folga de um dia para o fuso). */
function openWhere(userId: string): Prisma.PremiumPaymentWhereInput {
  return {
    userId,
    status: "PENDING",
    dueDate: { gte: new Date(Date.now() - 24 * 60 * 60 * 1000) },
  };
}

/** A cobrança aberta mais recente da pessoa, de qualquer plano. */
export function openPremiumPayment(userId: string) {
  return prisma.premiumPayment.findFirst({
    where: openWhere(userId),
    orderBy: { dueDate: "asc" },
    select: { invoiceUrl: true, dueDate: true, plan: true, amountCents: true },
  });
}

/** Assinatura em andamento, com quantas mensalidades já foram pagas. */
export async function activePremiumSubscription(userId: string) {
  const sub = await prisma.premiumSubscription.findFirst({
    where: { userId, status: "ACTIVE" },
    orderBy: { createdAt: "desc" },
    select: { id: true, plan: true, amountCents: true, totalPayments: true },
  });
  if (!sub) return null;
  const paid = await prisma.premiumPayment.count({
    where: { subscriptionId: sub.id, status: "PAID" },
  });
  return { ...sub, paid };
}

async function ensureCustomer(
  user: { id: string; name: string; email: string; asaasCustomerId: string | null },
  cpfCnpj: string,
): Promise<string> {
  if (user.asaasCustomerId) {
    // a pessoa pode ter digitado outro CPF desta vez
    await updateCustomer(user.asaasCustomerId, { cpfCnpj });
    return user.asaasCustomerId;
  }
  const customer = await createCustomer({
    name: user.name,
    email: user.email,
    cpfCnpj,
    externalReference: user.id,
  });
  await prisma.user.update({ where: { id: user.id }, data: { asaasCustomerId: customer.id } });
  return customer.id;
}

/** Grava (uma vez só) uma mensalidade da assinatura vinda do Asaas. */
function recordSubscriptionPayment(sub: PremiumSubscription, remote: AsaasPayment) {
  return prisma.premiumPayment.upsert({
    where: { asaasPaymentId: remote.id },
    update: {},
    create: {
      userId: sub.userId,
      asaasPaymentId: remote.id,
      plan: sub.plan,
      subscriptionId: sub.id,
      amountCents: sub.amountCents,
      months: PLAN_SETUP[sub.plan].months,
      invoiceUrl: remote.invoiceUrl,
      dueDate: endOfDaySaoPaulo(remote.dueDate),
    },
  });
}

/** A primeira mensalidade pode levar um instante para aparecer no Asaas. */
async function firstSubscriptionPayment(asaasSubscriptionId: string): Promise<AsaasPayment | null> {
  for (let attempt = 0; attempt < 3; attempt++) {
    const payments = await listSubscriptionPayments(asaasSubscriptionId);
    const first = payments.sort((a, b) => a.dueDate.localeCompare(b.dueDate))[0];
    if (first) return first;
    await new Promise((resolve) => setTimeout(resolve, 1000));
  }
  return null;
}

/**
 * Cria a cobrança (ou a assinatura, nos planos mensal e semestral) no Asaas e devolve o link
 * de pagamento. O premium só é liberado quando o webhook confirma o pagamento.
 * `invoiceUrl` null: a assinatura foi criada, mas a primeira mensalidade ainda
 * não saiu; o link chega por e-mail e aparece na página do premium.
 */
export async function createPremiumCheckout(
  userId: string,
  plan: PremiumPlanValue,
  cpfCnpj: string,
): Promise<{ invoiceUrl: string | null }> {
  const offer = getPremiumOffers().find((item) => item.plan === plan);
  if (!offer) throw new HttpError("Esse plano não está disponível agora.", 503);

  const user = await prisma.user.findUnique({
    where: { id: userId },
    select: { id: true, name: true, email: true, asaasCustomerId: true },
  });
  if (!user) throw new HttpError("Conta não encontrada.", 404);

  if (isSubscriptionPlan(plan)) {
    // uma assinatura por vez, seja mensal ou semestral
    const active = await prisma.premiumSubscription.findFirst({
      where: { userId, status: "ACTIVE" },
      select: { id: true },
    });
    if (active) {
      const pending = await prisma.premiumPayment.findFirst({
        where: { ...openWhere(userId), subscriptionId: active.id },
        orderBy: { dueDate: "asc" },
        select: { invoiceUrl: true },
      });
      if (pending) return { invoiceUrl: pending.invoiceUrl };
      throw new HttpError("Você já tem uma assinatura ativa.", 409);
    }
  } else {
    const existing = await prisma.premiumPayment.findFirst({
      where: { ...openWhere(userId), plan, amountCents: offer.priceCents },
      orderBy: { createdAt: "desc" },
      select: { invoiceUrl: true },
    });
    if (existing) return { invoiceUrl: existing.invoiceUrl };
  }

  const setup = PLAN_SETUP[plan];
  try {
    const customerId = await ensureCustomer(user, cpfCnpj);
    const dueDate = dueDateString(DUE_IN_DAYS);

    if (isSubscriptionPlan(plan)) {
      const remoteSub = await createSubscription({
        customer: customerId,
        value: offer.priceCents / 100,
        nextDueDate: dueDate,
        maxPayments: offer.payments,
        description: setup.description,
        externalReference: user.id,
      });
      const sub = await prisma.premiumSubscription.create({
        data: {
          userId: user.id,
          asaasSubscriptionId: remoteSub.id,
          plan,
          amountCents: offer.priceCents,
          totalPayments: offer.payments,
        },
      });
      const first = await firstSubscriptionPayment(remoteSub.id);
      if (!first) return { invoiceUrl: null };
      await recordSubscriptionPayment(sub, first);
      return { invoiceUrl: first.invoiceUrl };
    }

    const payment = await createPayment({
      customer: customerId,
      value: offer.priceCents / 100,
      dueDate,
      description: setup.description,
      externalReference: user.id,
    });
    await prisma.premiumPayment.create({
      data: {
        userId: user.id,
        asaasPaymentId: payment.id,
        plan,
        amountCents: offer.priceCents,
        months: offer.months,
        invoiceUrl: payment.invoiceUrl,
        dueDate: endOfDaySaoPaulo(dueDate),
      },
    });
    return { invoiceUrl: payment.invoiceUrl };
  } catch (error) {
    if (error instanceof HttpError) throw error;
    toHttpError(error);
  }
}

type Tx = Prisma.TransactionClient;

async function shiftPremium(tx: Tx, userId: string, months: number) {
  const current = await tx.user.findUnique({ where: { id: userId }, select: { premiumUntil: true } });
  await tx.user.update({
    where: { id: userId },
    data: { premiumUntil: premiumUntilAfter(current?.premiumUntil ?? null, months) },
  });
}

/** Eventos de cobrança que fazem a gente reconsultar a cobrança no Asaas. */
const HANDLED_EVENTS = new Set([
  "PAYMENT_CREATED",
  "PAYMENT_RECEIVED",
  "PAYMENT_CONFIRMED",
  "PAYMENT_REFUNDED",
  "PAYMENT_DELETED",
  "PAYMENT_CHARGEBACK_REQUESTED",
  "PAYMENT_CHARGEBACK_DISPUTE",
]);

const REVERSED_STATUSES = new Set([
  "REFUNDED",
  "REFUND_REQUESTED",
  "REFUND_IN_PROGRESS",
  "CHARGEBACK_REQUESTED",
  "CHARGEBACK_DISPUTE",
]);

/**
 * Processa um evento de cobrança do webhook do Asaas. Não confia no corpo do
 * evento: busca a cobrança na API do Asaas e decide pelo status de lá. É
 * idempotente (o Asaas reenvia eventos): o premium só muda na troca de status.
 */
export async function handleAsaasEvent(event: string, asaasPaymentId: string): Promise<void> {
  if (!HANDLED_EVENTS.has(event)) return;

  let local = await prisma.premiumPayment.findUnique({ where: { asaasPaymentId } });
  const remote = await getPayment(asaasPaymentId);

  if (!local && remote.subscription) {
    // mensalidade nova de uma assinatura nossa
    const sub = await prisma.premiumSubscription.findUnique({
      where: { asaasSubscriptionId: remote.subscription },
    });
    if (sub) local = await recordSubscriptionPayment(sub, remote);
  }
  // cobrança que não é do premium do Fokar
  if (!local) return;

  if (ASAAS_PAID_STATUSES.has(remote.status)) {
    if (Math.round(remote.value * 100) !== local.amountCents) {
      console.error("[premium/asaas] valor pago difere do cobrado", asaasPaymentId);
      return;
    }
    const paid = local;
    await prisma.$transaction(async (tx) => {
      const changed = await tx.premiumPayment.updateMany({
        where: { id: paid.id, status: { in: ["PENDING", "CANCELED"] } },
        data: { status: "PAID", paidAt: new Date() },
      });
      if (changed.count !== 1) return;
      await shiftPremium(tx, paid.userId, paid.months);
      if (paid.subscriptionId) {
        const sub = await tx.premiumSubscription.findUnique({ where: { id: paid.subscriptionId } });
        const paidCount = await tx.premiumPayment.count({
          where: { subscriptionId: paid.subscriptionId, status: "PAID" },
        });
        if (sub && sub.status === "ACTIVE" && paidCount >= sub.totalPayments) {
          await tx.premiumSubscription.update({ where: { id: sub.id }, data: { status: "FINISHED" } });
        }
      }
    });
    return;
  }

  if (REVERSED_STATUSES.has(remote.status)) {
    const refunded = local;
    await prisma.$transaction(async (tx) => {
      const changed = await tx.premiumPayment.updateMany({
        where: { id: refunded.id, status: "PAID" },
        data: { status: "REFUNDED" },
      });
      if (changed.count === 1) await shiftPremium(tx, refunded.userId, -refunded.months);
    });
    return;
  }

  if (remote.deleted || event === "PAYMENT_DELETED") {
    await prisma.premiumPayment.updateMany({
      where: { id: local.id, status: "PENDING" },
      data: { status: "CANCELED" },
    });
  }
}

/**
 * Assinatura removida ou inativada no Asaas: para de contar como ativa, e as
 * mensalidades ainda abertas deixam de aparecer para pagar.
 */
export async function handleAsaasSubscriptionEvent(
  event: string,
  asaasSubscriptionId: string,
): Promise<void> {
  if (event !== "SUBSCRIPTION_DELETED" && event !== "SUBSCRIPTION_INACTIVATED") return;
  const sub = await prisma.premiumSubscription.findUnique({ where: { asaasSubscriptionId } });
  if (!sub || sub.status !== "ACTIVE") return;
  await prisma.$transaction([
    prisma.premiumSubscription.update({ where: { id: sub.id }, data: { status: "CANCELED" } }),
    prisma.premiumPayment.updateMany({
      where: { subscriptionId: sub.id, status: "PENDING" },
      data: { status: "CANCELED" },
    }),
  ]);
}
