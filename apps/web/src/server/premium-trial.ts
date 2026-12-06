import { prisma } from "@respondeaki/db";

import { HttpError } from "@/lib/api-route";

/** Dias de premium do teste grátis. */
export const PREMIUM_TRIAL_DAYS = 7;

/**
 * Pode ativar o teste grátis quem nunca usou o premium: nunca ativou o
 * teste, nunca teve `premiumUntil` e nunca pagou. Admins já têm tudo.
 */
export async function premiumTrialEligible(userId: string): Promise<boolean> {
  const user = await prisma.user.findUnique({
    where: { id: userId },
    select: { role: true, premiumUntil: true, premiumTrialUsedAt: true },
  });
  if (!user || user.role === "ADMIN") return false;
  if (user.premiumTrialUsedAt || user.premiumUntil) return false;
  const paid = await prisma.premiumPayment.count({
    where: { userId, status: { in: ["PAID", "REFUNDED"] } },
  });
  return paid === 0;
}

/** Ativa o teste grátis; devolve até quando o premium vale. */
export async function startPremiumTrial(userId: string): Promise<{ premiumUntil: string }> {
  if (!(await premiumTrialEligible(userId))) {
    throw new HttpError("O teste grátis é só para quem nunca teve o premium.", 409);
  }
  const now = new Date();
  const premiumUntil = new Date(now.getTime() + PREMIUM_TRIAL_DAYS * 24 * 60 * 60_000);
  // condição no próprio update: dois cliques ao mesmo tempo ativam uma vez só
  const { count } = await prisma.user.updateMany({
    where: { id: userId, premiumTrialUsedAt: null, premiumUntil: null },
    data: { premiumTrialUsedAt: now, premiumUntil },
  });
  if (count === 0) {
    throw new HttpError("O teste grátis é só para quem nunca teve o premium.", 409);
  }
  return { premiumUntil: premiumUntil.toISOString() };
}
