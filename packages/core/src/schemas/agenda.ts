import { z } from "zod";

import { addDays } from "../study/stats";

export const AGENDA_KINDS = ["PROVA", "TRABALHO", "LISTA", "OUTRO"] as const;
export type AgendaKindValue = (typeof AGENDA_KINDS)[number];

export const agendaKindLabels: Record<AgendaKindValue, string> = {
  PROVA: "Prova",
  TRABALHO: "Trabalho",
  LISTA: "Lista",
  OUTRO: "Outro",
};

export const MAX_AGENDA_TITLE = 100;
export const MAX_AGENDA_NOTES = 500;

/** Um dia que existe no calendário, no formato YYYY-MM-DD. */
const isoDate = z
  .string()
  .regex(/^20\d{2}-\d{2}-\d{2}$/, "Escolha a data")
  .refine((value) => {
    const date = new Date(`${value}T00:00:00Z`);
    return (
      !Number.isNaN(date.getTime()) && date.toISOString().startsWith(value)
    );
  }, "Essa data não existe");

const fields = {
  kind: z.enum(AGENDA_KINDS),
  title: z
    .string()
    .trim()
    .min(2, "Dê um nome ao compromisso")
    .max(MAX_AGENDA_TITLE, "Nome muito longo"),
  date: isoDate,
  time: z
    .string()
    .regex(/^([01]\d|2[0-3]):[0-5]\d$/, "Horário inválido")
    .nullish(),
  subjectId: z.string().min(1).max(64).nullish(),
  notes: z.string().trim().max(MAX_AGENDA_NOTES, "Anotação muito longa").nullish(),
};

export const createAgendaItemSchema = z.object(fields);
export type CreateAgendaItemInput = z.infer<typeof createAgendaItemSchema>;

export const updateAgendaItemSchema = z
  .object({ ...fields, done: z.boolean() })
  .partial();
export type UpdateAgendaItemInput = z.infer<typeof updateAgendaItemSchema>;

/** Dias de `from` até `to` (negativo se `to` já passou). */
export function daysBetween(from: string, to: string): number {
  return Math.round(
    (Date.parse(`${to}T00:00:00Z`) - Date.parse(`${from}T00:00:00Z`)) /
      86_400_000,
  );
}

/** "hoje", "amanhã", "em 5 dias", "ontem", "há 3 dias" */
export function relativeDay(today: string, date: string): string {
  const days = daysBetween(today, date);
  if (days === 0) return "hoje";
  if (days === 1) return "amanhã";
  if (days === -1) return "ontem";
  return days > 0 ? `em ${days} dias` : `há ${-days} dias`;
}

/**
 * Semanas do mês (YYYY-MM), de domingo a sábado, com os dias dos meses
 * vizinhos completando a primeira e a última.
 */
export function monthWeeks(month: string): string[][] {
  const first = `${month}-01`;
  const start = addDays(first, -new Date(`${first}T00:00:00Z`).getUTCDay());
  const weeks: string[][] = [];

  for (
    let cursor = start;
    cursor.slice(0, 7) <= month;
    cursor = addDays(cursor, 7)
  ) {
    weeks.push(Array.from({ length: 7 }, (_, index) => addDays(cursor, index)));
  }
  return weeks;
}

/** Soma meses a um YYYY-MM. */
export function addMonths(month: string, delta: number): string {
  const [year, number] = month.split("-").map(Number);
  return new Date(Date.UTC(year ?? 1970, (number ?? 1) - 1 + delta, 1))
    .toISOString()
    .slice(0, 7);
}

/** Presença numa aula: fui (true), faltei (false) ou desmarcar (null). */
export const classAttendanceSchema = z.object({
  subjectId: z.string().min(1, "Escolha a matéria").max(64),
  date: isoDate,
  present: z.boolean().nullable(),
});

export type ClassAttendanceInput = z.infer<typeof classAttendanceSchema>;

/** Quantos dias faltam para o compromisso entrar no aviso de "está chegando". */
export const AGENDA_WARNING_DAYS = 7;
