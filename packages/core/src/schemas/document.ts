import { z } from "zod";

export const MAX_THUMBNAIL_BYTES = 2 * 1024 * 1024;

export const MAX_PDF_BYTES = 25 * 1024 * 1024;
export const MAX_PDF_SIZE_MB = MAX_PDF_BYTES / (1024 * 1024);

export const DOCUMENT_TYPES = [
  "PROVA",
  "RESUMO",
  "LISTA",
  "GABARITO",
  "APOSTILA",
  "TRABALHO",
] as const;

export type DocumentTypeValue = (typeof DOCUMENT_TYPES)[number];

export const documentTypeSchema = z.enum(DOCUMENT_TYPES);

export const documentTypeLabels: Record<DocumentTypeValue, string> = {
  PROVA: "Prova",
  RESUMO: "Resumo",
  LISTA: "Lista de exercícios",
  GABARITO: "Gabarito",
  APOSTILA: "Apostila",
  TRABALHO: "Trabalho",
};

export const uploadRequestSchema = z.object({
  filename: z
    .string()
    .min(1, "Informe o arquivo")
    .max(255)
    .refine(
      (name) => name.toLowerCase().endsWith(".pdf"),
      "Envie um arquivo no formato PDF",
    ),
  size: z
    .number()
    .int()
    .positive("Arquivo vazio")
    .max(MAX_PDF_BYTES, `O PDF pode ter no máximo ${MAX_PDF_SIZE_MB} MB`),
});

export type UploadRequestInput = z.infer<typeof uploadRequestSchema>;

export const createDocumentSchema = z.object({
  fileKey: z.string().min(1, "Arquivo não enviado").max(512),
  thumbnailKey: z.string().max(512).optional(),
  subjectId: z.string().min(1, "Escolha a matéria").max(64),
  type: documentTypeSchema,
  title: z
    .string()
    .trim()
    .min(3, "O título precisa ter ao menos 3 caracteres")
    .max(120, "Título muito longo"),
  description: z
    .string()
    .trim()
    .max(1000, "Descrição muito longa")
    .optional(),
});

export type CreateDocumentInput = z.infer<typeof createDocumentSchema>;
