import { z } from "zod";

export const REPORT_REASONS = [
  "COPYRIGHT",
  "SPAM",
  "OFFENSIVE",
  "HARASSMENT",
  "INAPPROPRIATE",
  "FAKE_PROFILE",
  "WRONG_SUBJECT",
  "LOW_QUALITY",
  "OTHER",
] as const;

export type ReportReasonValue = (typeof REPORT_REASONS)[number];

export const reportReasonSchema = z.enum(REPORT_REASONS);

export const reportReasonLabels: Record<ReportReasonValue, string> = {
  COPYRIGHT: "Direitos autorais / material sem permissão",
  SPAM: "Spam ou divulgação",
  OFFENSIVE: "Conteúdo ofensivo ou discurso de ódio",
  HARASSMENT: "Assédio, ameaça ou perseguição",
  INAPPROPRIATE: "Conteúdo sexual, violento ou impróprio",
  FAKE_PROFILE: "Perfil falso ou se passando por outra pessoa",
  WRONG_SUBJECT: "Está na matéria errada",
  LOW_QUALITY: "Arquivo ilegível ou corrompido",
  OTHER: "Outro motivo",
};

/** O que pode ser denunciado pelo site. */
export const REPORT_TARGETS = ["DOCUMENT", "USER", "FEED_POST", "FEED_COMMENT"] as const;
export type ReportTargetValue = (typeof REPORT_TARGETS)[number];

export const reportTargetLabels: Record<ReportTargetValue, string> = {
  DOCUMENT: "Material",
  USER: "Conta",
  FEED_POST: "Publicação",
  FEED_COMMENT: "Comentário",
};

/** Motivos que fazem sentido para cada tipo de alvo, na ordem do menu. */
export const reportReasonsFor: Record<ReportTargetValue, readonly ReportReasonValue[]> = {
  DOCUMENT: ["COPYRIGHT", "SPAM", "OFFENSIVE", "INAPPROPRIATE", "WRONG_SUBJECT", "LOW_QUALITY", "OTHER"],
  USER: ["HARASSMENT", "FAKE_PROFILE", "SPAM", "OFFENSIVE", "INAPPROPRIATE", "OTHER"],
  FEED_POST: ["SPAM", "OFFENSIVE", "HARASSMENT", "INAPPROPRIATE", "COPYRIGHT", "OTHER"],
  FEED_COMMENT: ["SPAM", "OFFENSIVE", "HARASSMENT", "INAPPROPRIATE", "OTHER"],
};

export const createReportSchema = z
  .object({
    targetType: z.enum(REPORT_TARGETS),
    targetId: z.string().min(1).max(64),
    reason: reportReasonSchema,
    details: z.string().trim().max(1000, "Muito longo").optional(),
  })
  .refine((input) => reportReasonsFor[input.targetType].includes(input.reason), {
    message: "Motivo inválido para este tipo de denúncia.",
    path: ["reason"],
  });

export type CreateReportInput = z.infer<typeof createReportSchema>;

export const resolveReportSchema = z.object({
  action: z.enum(["resolved", "dismissed"]),
});

export const moderateDocumentSchema = z.object({
  status: z.enum(["APPROVED", "REJECTED", "REMOVED"]),
});

export type ModerateStatus = z.infer<typeof moderateDocumentSchema>["status"];
// ---------------------------------------------------------------------------
// Sanções da moderação
// ---------------------------------------------------------------------------

/** Prazos de silenciar/restringir; "permanent" vale até ser retirada. */
export const SANCTION_DURATIONS = ["1h", "24h", "7d", "30d", "permanent"] as const;
export type SanctionDuration = (typeof SANCTION_DURATIONS)[number];

export const sanctionDurationLabels: Record<SanctionDuration, string> = {
  "1h": "1 hora",
  "24h": "24 horas",
  "7d": "7 dias",
  "30d": "30 dias",
  permanent: "Até retirar",
};

export const sanctionSchema = z.object({
  kind: z.enum(["mute", "restrict"]),
  duration: z.enum(SANCTION_DURATIONS),
  reason: z.string().trim().min(3, "Diga o motivo.").max(500, "Use até 500 caracteres."),
});

export type SanctionInput = z.infer<typeof sanctionSchema>;

export const liftSanctionSchema = z.object({ kind: z.enum(["mute", "restrict"]) });

export const deletionRequestSchema = z.object({
  reason: z.string().trim().min(10, "Explique o motivo (mín. 10 caracteres).").max(1000),
});

export const decideDeletionSchema = z.object({ approve: z.boolean() });
