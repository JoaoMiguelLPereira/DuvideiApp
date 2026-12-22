/**
 * Enfeites de Natal por tempo limitado em todos os temas.
 * Janela de Natal: 1º de dezembro até 6 de janeiro (inclusive).
 */
export const CHRISTMAS_START_MONTH = 11; // dezembro (0-indexed)
export const CHRISTMAS_START_DAY = 1;
export const CHRISTMAS_END_MONTH = 0; // janeiro (0-indexed)
export const CHRISTMAS_END_DAY = 6;

/** Chave no localStorage: "1" quando o usuário desativou os enfeites de Natal. */
export const CHRISTMAS_DISABLED_KEY = "tema-natal-off";

/** Verifica se a data informada (padrão: agora) está dentro do período de Natal. */
export function isChristmasSeason(date: Date = new Date()): boolean {
  const month = date.getMonth();
  const day = date.getDate();
  if (month === CHRISTMAS_START_MONTH && day >= CHRISTMAS_START_DAY) {
    return true;
  }
  if (month === CHRISTMAS_END_MONTH && day <= CHRISTMAS_END_DAY) {
    return true;
  }
  return false;
}
