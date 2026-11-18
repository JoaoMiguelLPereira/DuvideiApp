import { z } from "zod";

export const REPORT_REASONS = [
  "COPYRIGHT",
  "SPAM",
  "OFFENSIVE",
  "WRONG_SUBJECT",
  "LOW_QUALITY",
  "OTHER",
] as const;

export type ReportReasonValue = (typeof REPORT_REASONS)[number];

export const reportReasonSchema = z.enum(REPORT_REASONS);

export const reportReasonLabels: Record<ReportReasonValue, string> = {
  COPYRIGHT: "Direitos autorais / material sem permissão",
  SPAM: "Spam ou divulgação",
  OFFENSIVE: "Conteúdo ofensivo",
  WRONG_SUBJECT: "Está na matéria errada",
  LOW_QUALITY: "Arquivo ilegível ou corrompido",
  OTHER: "Outro motivo",
};

export const createReportSchema = z.object({
  // Fase 1: denúncias só de documentos; o enum do banco já aceita POST/ANSWER/COMMENT/USER
  targetType: z.literal("DOCUMENT"),
  targetId: z.string().min(1).max(64),
  reason: reportReasonSchema,
  details: z.string().trim().max(1000, "Muito longo").optional(),
});

export type CreateReportInput = z.infer<typeof createReportSchema>;

export const resolveReportSchema = z.object({
  action: z.enum(["resolved", "dismissed"]),
});

export const moderateDocumentSchema = z.object({
  status: z.enum(["APPROVED", "REJECTED", "REMOVED"]),
});

export type ModerateStatus = z.infer<typeof moderateDocumentSchema>["status"];