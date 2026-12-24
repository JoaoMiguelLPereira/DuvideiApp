/**
 * Enfeites sazonais por tempo limitado em todos os temas:
 * - Natal ("christmas"): 1º a 26 de dezembro
 * - Ano Novo ("newyear"): 27 de dezembro a 6 de janeiro
 */
export type HolidayId = "christmas" | "newyear";

export const CHRISTMAS_START_MONTH = 11; // dezembro (0-indexed)
export const CHRISTMAS_START_DAY = 1;
export const CHRISTMAS_END_DAY = 26;

export const NEWYEAR_START_MONTH = 11; // dezembro (0-indexed)
export const NEWYEAR_START_DAY = 27;
export const NEWYEAR_END_MONTH = 0; // janeiro (0-indexed)
export const NEWYEAR_END_DAY = 6;

/** Chaves no localStorage: "1" quando o usuário desativou os enfeites daquela época. */
export const HOLIDAY_DISABLED_KEYS: Record<HolidayId, string> = {
  christmas: "tema-natal-off",
  newyear: "tema-ano-novo-off",
};

export const HOLIDAY_LABELS: Record<HolidayId, string> = {
  christmas: "Enfeites de Natal",
  newyear: "Enfeites de Ano Novo",
};

/** Retorna o feriado sazonal ativo na data informada (padrão: agora), ou null. */
export function getActiveHoliday(date: Date = new Date()): HolidayId | null {
  const month = date.getMonth();
  const day = date.getDate();

  if (month === CHRISTMAS_START_MONTH && day >= CHRISTMAS_START_DAY && day <= CHRISTMAS_END_DAY) {
    return "christmas";
  }
  if (
    (month === NEWYEAR_START_MONTH && day >= NEWYEAR_START_DAY) ||
    (month === NEWYEAR_END_MONTH && day <= NEWYEAR_END_DAY)
  ) {
    return "newyear";
  }
  return null;
}

export function isChristmasSeason(date: Date = new Date()): boolean {
  return getActiveHoliday(date) === "christmas";
}

export function isNewYearSeason(date: Date = new Date()): boolean {
  return getActiveHoliday(date) === "newyear";
}
