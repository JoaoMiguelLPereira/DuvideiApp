import { z } from "zod";

import { minutesOf, slotsOverlap } from "./class-slot";

export const MAX_BLOCK_TOPIC = 80;
/** Blocos por semana: o bastante para um cronograma cheio, sem abuso. */
export const MAX_STUDY_BLOCKS = 80;

const timeSchema = z
  .string()
  .regex(/^([01]\d|2[0-3]):[0-5]\d$/, "Horário inválido");
const weekdaySchema = z.number().int().min(0).max(6);

const blockFields = {
  subjectId: z.string().min(1).max(64).nullish(),
  startTime: timeSchema,
  endTime: timeSchema,
  topic: z.string().trim().max(MAX_BLOCK_TOPIC, "Assunto muito longo").nullish(),
};

const endsAfterStart = (block: { startTime: string; endTime: string }) =>
  block.endTime > block.startTime;
const endsAfterStartMessage = {
  message: "O bloco precisa terminar depois de começar",
  path: ["endTime"],
};

/** Cria o mesmo bloco em um ou mais dias da semana. */
export const createStudyBlocksSchema = z
  .object({
    ...blockFields,
    weekdays: z
      .array(weekdaySchema)
      .min(1, "Escolha o dia da semana")
      .max(7)
      .transform((days) => [...new Set(days)]),
  })
  .refine(endsAfterStart, endsAfterStartMessage);
export type CreateStudyBlocksInput = z.infer<typeof createStudyBlocksSchema>;

export const updateStudyBlockSchema = z
  .object({ ...blockFields, weekday: weekdaySchema })
  .refine(endsAfterStart, endsAfterStartMessage);
export type UpdateStudyBlockInput = z.infer<typeof updateStudyBlockSchema>;

/** Pedido do gerador automático de cronograma. */
export const generatePlanSchema = z.object({
  /** horas de estudo por semana, fora as aulas */
  weeklyHours: z.number().int().min(1, "Pelo menos 1 hora").max(60, "No máximo 60 horas"),
  weekdays: z.array(weekdaySchema).min(1, "Escolha pelo menos um dia").max(7),
  /** janela do dia em que dá para estudar */
  from: timeSchema,
  to: timeSchema,
  /** duração de cada bloco, em minutos */
  blockMinutes: z.union([z.literal(30), z.literal(45), z.literal(60), z.literal(90), z.literal(120)]),
  /** apaga os blocos atuais antes de gerar */
  replace: z.boolean(),
}).refine((plan) => plan.to > plan.from, {
  message: "O horário final precisa ser depois do inicial",
  path: ["to"],
});
export type GeneratePlanInput = z.infer<typeof generatePlanSchema>;

type Busy = { weekday: number; startTime: string; endTime: string };
export type PlanSubject = {
  id: string;
  /** peso relativo: matéria com prova perto pesa mais */
  weight: number;
};
export type PlannedBlock = {
  subjectId: string;
  weekday: number;
  startTime: string;
  endTime: string;
};

function timeOf(minutes: number): string {
  return `${String(Math.floor(minutes / 60)).padStart(2, "0")}:${String(minutes % 60).padStart(2, "0")}`;
}

/**
 * Monta um cronograma semanal: divide as horas entre as matérias pelo peso e
 * encaixa os blocos nos horários livres (sem bater com aula nem com outro
 * bloco), espalhando pelos dias para não acumular tudo num dia só.
 */
export function buildStudyPlan(
  input: Pick<GeneratePlanInput, "weeklyHours" | "weekdays" | "from" | "to" | "blockMinutes">,
  subjects: PlanSubject[],
  busy: Busy[],
): PlannedBlock[] {
  if (subjects.length === 0) return [];

  const totalBlocks = Math.floor((input.weeklyHours * 60) / input.blockMinutes);
  if (totalBlocks === 0) return [];

  // blocos por matéria, proporcional ao peso (maiores restos primeiro)
  const totalWeight = subjects.reduce((sum, subject) => sum + subject.weight, 0);
  const shares = subjects.map((subject) => {
    const exact = (subject.weight / totalWeight) * totalBlocks;
    return { id: subject.id, count: Math.floor(exact), rest: exact - Math.floor(exact) };
  });
  let missing = totalBlocks - shares.reduce((sum, share) => sum + share.count, 0);
  for (const share of [...shares].sort((a, b) => b.rest - a.rest)) {
    if (missing <= 0) break;
    share.count += 1;
    missing -= 1;
  }

  // fila intercalada: A, B, C, A, B, A... para variar a matéria ao longo da semana
  const queue: string[] = [];
  const remaining = new Map(shares.map((share) => [share.id, share.count]));
  while ([...remaining.values()].some((count) => count > 0)) {
    for (const share of shares) {
      const left = remaining.get(share.id) ?? 0;
      if (left > 0) {
        queue.push(share.id);
        remaining.set(share.id, left - 1);
      }
    }
  }

  // horários livres de cada dia, em ordem
  const days = [...new Set(input.weekdays)].sort((a, b) => ((a + 6) % 7) - ((b + 6) % 7));
  const start = minutesOf(input.from);
  const end = minutesOf(input.to);
  const freeByDay = new Map<number, number[]>();
  for (const day of days) {
    const starts: number[] = [];
    for (let t = start; t + input.blockMinutes <= end; t += 15) {
      const candidate = { weekday: day, startTime: timeOf(t), endTime: timeOf(t + input.blockMinutes) };
      if (!busy.some((item) => slotsOverlap(item, candidate))) starts.push(t);
    }
    freeByDay.set(day, starts);
  }

  const placed: PlannedBlock[] = [];
  const isFree = (day: number, t: number) =>
    !placed.some((block) =>
      slotsOverlap(block, { weekday: day, startTime: timeOf(t), endTime: timeOf(t + input.blockMinutes) }),
    );

  // um bloco por dia em cada rodada; com pausa de 15 min entre blocos do mesmo dia
  let dayIndex = 0;
  let stuck = 0;
  for (let index = 0; index < queue.length && stuck < days.length; ) {
    const day = days[dayIndex % days.length]!;
    dayIndex += 1;
    const sameDay = placed.filter((block) => block.weekday === day);
    const lastEnd = sameDay.length > 0 ? Math.max(...sameDay.map((block) => minutesOf(block.endTime))) : -Infinity;
    const slot = (freeByDay.get(day) ?? []).find(
      (t) => t >= lastEnd + 15 && isFree(day, t),
    );
    if (slot === undefined) {
      stuck += 1;
      continue;
    }
    stuck = 0;
    placed.push({
      subjectId: queue[index]!,
      weekday: day,
      startTime: timeOf(slot),
      endTime: timeOf(slot + input.blockMinutes),
    });
    index += 1;
  }

  return placed;
}
