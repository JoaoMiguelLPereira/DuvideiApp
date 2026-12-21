import { z } from "zod";

export const MAX_MESSAGE = 2000;
/** Recado que acompanha uma sessão compartilhada ou um convite. */
export const MAX_MESSAGE_NOTE = 300;
/** Convite pode marcar estudo para até este tanto de dias à frente. */
export const MAX_INVITE_DAYS_AHEAD = 60;
/**
 * Depois deste tempo do horário proposto (ou do envio, se era "agora"), o
 * convite não pode mais ser respondido.
 */
export const INVITE_EXPIRES_MS = 3 * 60 * 60 * 1000;

const note = z
  .string()
  .trim()
  .max(MAX_MESSAGE_NOTE, `Use no máximo ${MAX_MESSAGE_NOTE} caracteres no recado`)
  .default("");

const textMessage = z.object({
  kind: z.literal("TEXT").optional(),
  text: z
    .string()
    .trim()
    .min(1, "Escreva a mensagem")
    .max(MAX_MESSAGE, `Use no máximo ${MAX_MESSAGE} caracteres`),
});

const sessionMessage = z.object({
  kind: z.literal("SESSION"),
  sessionId: z.string().min(1).max(64),
  text: note,
});

const inviteMessage = z.object({
  kind: z.literal("INVITE"),
  subjectId: z.string().min(1).max(64).nullish(),
  /** horário proposto; sem horário é "agora" */
  at: z.iso.datetime({ offset: true }).nullish(),
  text: note,
});

/** Texto comum, uma sessão concluída ou um convite para estudar. */
export const sendMessageSchema = z.union([
  textMessage,
  sessionMessage,
  inviteMessage,
]);

export type SendMessageInput = z.infer<typeof sendMessageSchema>;

export const inviteReplySchema = z.object({
  accept: z.boolean(),
});

export type InviteReplyInput = z.infer<typeof inviteReplySchema>;

/** Até quando o convite pode ser respondido. */
export function inviteDeadline(invite: { at: Date | null; sentAt: Date }): Date {
  return new Date((invite.at ?? invite.sentAt).getTime() + INVITE_EXPIRES_MS);
}

/** Reações possíveis numa mensagem do chat. */
export const MESSAGE_REACTIONS = ["❤️", "😂", "😮", "😢", "🔥", "👍"] as const;
export type MessageReaction = (typeof MESSAGE_REACTIONS)[number];

/** Reagir a uma mensagem; `emoji: null` tira a reação. */
export const reactMessageSchema = z.object({
  messageId: z.string().min(1).max(64),
  emoji: z.enum(MESSAGE_REACTIONS).nullable(),
});
export type ReactMessageInput = z.infer<typeof reactMessageSchema>;
