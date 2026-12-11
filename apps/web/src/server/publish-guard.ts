import { getAccountState } from "@/server/account-state";

/**
 * Checagem de sanção usada pelas rotas que publicam. Fica fora de
 * `server/sanctions.ts` para `lib/api-route` poder importar sem ciclo.
 */
export type SanctionState = {
  mutedUntil: Date | null;
  restrictedUntil: Date | null;
  reason: string | null;
};

const active = (until: Date | null | undefined) =>
  until && until.getTime() > Date.now() ? until : null;

/** Sanções em vigor da conta (as vencidas contam como nenhuma). */
export async function getSanctionState(userId: string): Promise<SanctionState> {
  const state = await getAccountState(userId);
  return {
    mutedUntil: active(state?.mutedUntil),
    restrictedUntil: active(state?.restrictedUntil),
    reason: state?.sanctionReason ?? null,
  };
}

/** "permanente" fica 100 anos à frente: a coluna é só uma data. */
export const PERMANENT_YEARS = 100;

export function isPermanent(until: Date): boolean {
  return until.getFullYear() - new Date().getFullYear() > 50;
}

export function formatSanctionUntil(until: Date): string {
  if (isPermanent(until)) return "até a moderação retirar";
  return `até ${until.toLocaleString("pt-BR", {
    timeZone: "America/Sao_Paulo",
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  })}`;
}

/**
 * Mensagem de recusa se a conta não pode publicar agora (silenciada ou
 * restrita), ou null se pode. Vale para feed, comentários, mensagens, grupos,
 * fotos do perfil e materiais.
 */
export async function publishBlockMessage(userId: string): Promise<string | null> {
  const state = await getSanctionState(userId);
  if (state.restrictedUntil) {
    return `Sua conta está restrita ${formatSanctionUntil(state.restrictedUntil)}.`;
  }
  if (state.mutedUntil) {
    return `Você foi silenciado pela moderação ${formatSanctionUntil(state.mutedUntil)} e não pode publicar.`;
  }
  return null;
}

