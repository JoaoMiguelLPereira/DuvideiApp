import { z } from "zod";

import { termSchema } from "./enrollment";

/** Índice = dia da semana do JavaScript (0 = domingo). */
export const WEEKDAY_NAMES = [
  "domingo",
  "segunda",
  "terça",
  "quarta",
  "quinta",
  "sexta",
  "sábado",
] as const;

export const MAX_ROOM = 40;

const timeSchema = z
  .string()
  .regex(/^([01]\d|2[0-3]):[0-5]\d$/, "Horário inválido");
const weekdaySchema = z.number().int().min(0).max(6);

const slotFields = {
  subjectId: z.string().min(1, "Escolha a matéria").max(64),
  startTime: timeSchema,
  endTime: timeSchema,
  room: z.string().trim().max(MAX_ROOM, "Nome da sala muito longo").nullish(),
};

const endsAfterStart = (slot: { startTime: string; endTime: string }) =>
  slot.endTime > slot.startTime;
const endsAfterStartMessage = {
  message: "A aula precisa terminar depois de começar",
  path: ["endTime"],
};

/** Cria a mesma aula em um ou mais dias da semana. */
export const createClassSlotsSchema = z
  .object({
    ...slotFields,
    term: termSchema,
    weekdays: z
      .array(weekdaySchema)
      .min(1, "Escolha o dia da semana")
      .max(7)
      .transform((days) => [...new Set(days)]),
  })
  .refine(endsAfterStart, endsAfterStartMessage);

export type CreateClassSlotsInput = z.infer<typeof createClassSlotsSchema>;

export const updateClassSlotSchema = z
  .object({ ...slotFields, weekday: weekdaySchema })
  .refine(endsAfterStart, endsAfterStartMessage);

export type UpdateClassSlotInput = z.infer<typeof updateClassSlotSchema>;

/** Minutos desde a meia-noite de um "HH:mm". */
export function minutesOf(time: string): number {
  const [hours, minutes] = time.split(":").map(Number);
  return (hours ?? 0) * 60 + (minutes ?? 0);
}

type TimeSlot = { weekday: number; startTime: string; endTime: string };

/** Verdadeiro se as aulas se cruzam; uma começar quando a outra acaba, não. */
export function slotsOverlap(a: TimeSlot, b: TimeSlot): boolean {
  return (
    a.weekday === b.weekday &&
    a.startTime < b.endTime &&
    b.startTime < a.endTime
  );
}

/** Horas cheias que a grade mostra: de 7h a 18h, ou mais se houver aula fora. */
export function gridHours(slots: Omit<TimeSlot, "weekday">[]): {
  from: number;
  to: number;
} {
  return {
    from: Math.min(
      7,
      ...slots.map((slot) => Math.floor(minutesOf(slot.startTime) / 60)),
    ),
    to: Math.max(
      18,
      ...slots.map((slot) => Math.ceil(minutesOf(slot.endTime) / 60)),
    ),
  };
}

export const MAX_ACTIVITY_TITLE = 60;

const activityFields = {
  title: z
    .string()
    .trim()
    .min(2, "Dê um nome à atividade")
    .max(MAX_ACTIVITY_TITLE, "Nome muito longo"),
  startTime: timeSchema,
  endTime: timeSchema,
  place: z.string().trim().max(MAX_ROOM, "Nome do lugar muito longo").nullish(),
};

/** Atividade fora das aulas (estágio, academia...), em um ou mais dias. */
export const createScheduleActivitySchema = z
  .object({
    ...activityFields,
    term: termSchema,
    weekdays: z
      .array(weekdaySchema)
      .min(1, "Escolha o dia da semana")
      .max(7)
      .transform((days) => [...new Set(days)]),
  })
  .refine(endsAfterStart, {
    message: "A atividade precisa terminar depois de começar",
    path: ["endTime"],
  });

export type CreateScheduleActivityInput = z.infer<typeof createScheduleActivitySchema>;

export const updateScheduleActivitySchema = z
  .object({ ...activityFields, weekday: weekdaySchema })
  .refine(endsAfterStart, { message: "A atividade precisa terminar depois de começar", path: ["endTime"] });

export type UpdateScheduleActivityInput = z.infer<typeof updateScheduleActivitySchema>;
