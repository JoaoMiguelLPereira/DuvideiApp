import { cache } from "react";

import { prisma } from "@respondeaki/db";

/** Flashcards por dia no plano grátis (cartões diferentes respondidos no dia). */
export const FREE_FLASHCARDS_PER_DAY = 10;

/** O premium vale enquanto `premiumUntil` estiver no futuro. */
export function premiumActive(premiumUntil: Date | null | undefined): boolean {
  return premiumUntil != null && premiumUntil.getTime() > Date.now();
}

/**
 * Novo `premiumUntil` depois de somar (ou, se negativo, tirar) `months`.
 * Somar parte do fim do premium atual, se ainda vale, ou de agora. Tirar
 * meses que deixem a data no passado encerra o premium (null).
 */
export function premiumUntilAfter(
  current: Date | null,
  months: number,
  now = new Date(),
): Date | null {
  if (months === 0) return current;
  const base = current && current > now ? current : now;
  if (months < 0 && base === now) return null;
  const result = new Date(base);
  result.setMonth(result.getMonth() + months);
  return result > now ? result : null;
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
