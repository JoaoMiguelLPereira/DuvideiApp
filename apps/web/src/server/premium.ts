import { cache } from "react";

import { prisma } from "@respondeaki/db";

/** Flashcards por dia no plano grátis (cartões diferentes respondidos no dia). */
export const FREE_FLASHCARDS_PER_DAY = 10;

/** O premium vale enquanto `premiumUntil` estiver no futuro. */
export function premiumActive(premiumUntil: Date | null | undefined): boolean {
  return premiumUntil != null && premiumUntil.getTime() > Date.now();
}

/**
 * Se a pessoa tem o premium agora. Lido do banco a cada pedido (e não do
 * cookie da sessão), para valer na hora em que o admin ativa ou tira.
 * Admins têm tudo liberado, para conseguir testar.
 */
export const isPremium = cache(async (userId: string): Promise<boolean> => {
  const user = await prisma.user.findUnique({
    where: { id: userId },
    select: { premiumUntil: true, role: true },
  });
  if (!user) return false;
  return user.role === "ADMIN" || premiumActive(user.premiumUntil);
});

/** Meia-noite de hoje no fuso de São Paulo, para contar o limite diário. */
export function startOfTodaySaoPaulo(now = new Date()): Date {
  const day = new Intl.DateTimeFormat("en-CA", {
    timeZone: "America/Sao_Paulo",
  }).format(now);
  // São Paulo não tem horário de verão desde 2019: sempre UTC-3
  return new Date(`${day}T00:00:00-03:00`);
}
