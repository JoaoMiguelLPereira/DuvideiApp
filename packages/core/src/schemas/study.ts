import { z } from "zod";

export const SESSION_MODES = ["FREE", "POMODORO"] as const;
export type SessionModeValue = (typeof SESSION_MODES)[number];

/** Configuração padrão do Pomodoro (foco/pausa curta/pausa longa). */
export const POMODORO = {
  focus: 25 * 60,
  shortBreak: 5 * 60,
  longBreak: 15 * 60,
  cyclesBeforeLongBreak: 4,
} as const;

export const createStudySessionSchema = z.object({
  subjectId: z.string().min(1).max(64).nullish(),
  mode: z.enum(SESSION_MODES).default("FREE"),
  visibility: z.enum(["PRIVATE", "PUBLIC"]).default("PRIVATE"),
  note: z.string().trim().max(500, "Anotação muito longa").optional(),
});

export type CreateStudySessionInput = z.infer<typeof createStudySessionSchema>;

export const STUDY_SESSION_ACTIONS = ["pause", "resume", "finish", "note"] as const;

export const studySessionActionSchema = z.object({
  action: z.enum(STUDY_SESSION_ACTIONS),
  note: z.string().trim().max(500, "Anotação muito longa").optional(),
});

export type StudySessionActionInput = z.infer<typeof studySessionActionSchema>;

export const goalSchema = z.object({
  subjectId: z.string().min(1).max(64).nullish(),
  weeklyMinutes: z
    .number()
    .int()
    .min(15, "Defina ao menos 15 minutos")
    .max(7 * 24 * 60, "Valor acima do limite"),
});

export type GoalInput = z.infer<typeof goalSchema>;
