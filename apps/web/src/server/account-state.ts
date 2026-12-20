import { cache } from "react";

import { prisma } from "@respondeaki/db";

/**
 * Os campos da própria conta que quase toda página lê: os da sessão (callback
 * `jwt` do Auth.js), e-mail confirmado, onboarding do @ e premium. Numa
 * renderização, uma consulta só serve todos eles.
 *
 * Fora da renderização (server actions, rotas de API) o `cache` do React não
 * guarda nada e cada chamada vai ao banco, então uma leitura depois de uma
 * escrita nunca fica velha.
 */
export const getAccountState = cache(async function getAccountState(
  userId: string,
) {
  return prisma.user.findUnique({
    where: { id: userId },
    select: {
      sessionEpoch: true,
      role: true,
      handle: true,
      points: true,
      emailVerified: true,
      handleChosenAt: true,
      tourCompletedAt: true,
      premiumUntil: true,
      mutedUntil: true,
      restrictedUntil: true,
      sanctionReason: true,
    },
  });
});
