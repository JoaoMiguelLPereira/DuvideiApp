import { randomUUID } from "node:crypto";

import { prisma, type ExamSubmissionStatus } from "@respondeaki/db";
import { z } from "zod";

import { HttpError } from "@/lib/api-route";
import { detectImageType } from "@/lib/images";
import {
  copyObject,
  createDownloadUrl,
  createUploadUrl,
  deleteObject,
  objectExists,
  readObjectStart,
} from "@/lib/storage";

/**
 * Provas anteriores que os alunos mandam para a equipe. Não vão para a
 * biblioteca: ficam privadas até a equipe transformar em prova do site
 * (com gabarito) e marcar como publicada.
 */

export const EXAM_FILE_MAX_MB = 20;
const EXAM_FILE_MAX_BYTES = EXAM_FILE_MAX_MB * 1024 * 1024;
export const EXAM_MAX_FILES = 12;
const EXAM_TOTAL_MAX_BYTES = 80 * 1024 * 1024;

const ALLOWED = {
  "application/pdf": "pdf",
  "image/jpeg": "jpg",
  "image/png": "png",
  "image/webp": "webp",
} as const;
type AllowedType = keyof typeof ALLOWED;

export const STATUS_LABEL: Record<ExamSubmissionStatus, string> = {
  PENDING: "Recebida",
  IN_REVIEW: "Em análise",
  PUBLISHED: "Publicada",
  REJECTED: "Não aproveitada",
};

export type ExamFile = {
  key: string;
  name: string;
  size: number;
  contentType: AllowedType;
  role: "prova" | "gabarito";
};

// ---------------------------------------------------------------------------
// Envio (aluno)
// ---------------------------------------------------------------------------

export const examUploadSchema = z.object({
  filename: z.string().trim().min(1, "Arquivo sem nome.").max(255),
  size: z
    .number()
    .int()
    .positive("Arquivo vazio.")
    .max(EXAM_FILE_MAX_BYTES, `Cada arquivo pode ter até ${EXAM_FILE_MAX_MB} MB.`),
  contentType: z.enum(
    Object.keys(ALLOWED) as [AllowedType, ...AllowedType[]],
    "Envie PDF ou foto (JPG, PNG ou WEBP).",
  ),
});

function uploadPrefix(userId: string) {
  return `uploads/exams/${userId}/`;
}

/** Passo 1: URL assinada para o browser mandar o arquivo direto ao storage. */
export async function createExamUploadUrl(
  userId: string,
  input: z.infer<typeof examUploadSchema>,
) {
  const key = `${uploadPrefix(userId)}${randomUUID()}.${ALLOWED[input.contentType]}`;
  const uploadUrl = await createUploadUrl(key, input.contentType, input.size);
  return { uploadUrl, key };
}

export const examSubmissionSchema = z.object({
  institution: z
    .string()
    .trim()
    .min(2, "Diga de qual faculdade é a prova.")
    .max(120, "Nome da faculdade muito longo."),
  courseName: z
    .string()
    .trim()
    .min(2, "Diga de qual matéria é a prova.")
    .max(120, "Nome da matéria muito longo."),
  courseSlug: z.string().trim().max(120).nullish(),
  examLabel: z
    .string()
    .trim()
    .min(2, "Diga qual prova é (ex.: P1 2024.1).")
    .max(80, "Use até 80 caracteres em qual prova é."),
  hasAnswerKey: z.boolean(),
  notes: z.string().trim().max(1000, "Use até 1000 caracteres nas observações.").nullish(),
  files: z
    .array(
      z.object({
        key: z.string().min(1).max(512),
        name: z.string().trim().min(1).max(255),
        role: z.enum(["prova", "gabarito"]),
      }),
    )
    .min(1, "Anexe a prova.")
    .max(EXAM_MAX_FILES, `Envie no máximo ${EXAM_MAX_FILES} arquivos.`),
});

/** Passo 2: confere cada arquivo enviado, move para a pasta definitiva e cria o envio. */
export async function createExamSubmission(
  userId: string,
  input: z.infer<typeof examSubmissionSchema>,
) {
  if (!input.files.some((file) => file.role === "prova")) {
    throw new HttpError("Anexe pelo menos um arquivo da prova.", 422);
  }
  const prefix = uploadPrefix(userId);
  if (input.files.some((file) => !file.key.startsWith(prefix))) {
    throw new HttpError("Arquivo inválido. Envie de novo.", 422);
  }
  if (new Set(input.files.map((file) => file.key)).size !== input.files.length) {
    throw new HttpError("Arquivo repetido no envio.", 422);
  }

  const checked: ExamFile[] = [];
  let total = 0;
  try {
    for (const file of input.files) {
      const head = await objectExists(file.key);
      if (!head) throw new HttpError(`O arquivo "${file.name}" não chegou. Envie de novo.`, 422);
      if (head.size > EXAM_FILE_MAX_BYTES) {
        throw new HttpError(`"${file.name}" passa de ${EXAM_FILE_MAX_MB} MB.`, 422);
      }
      total += head.size;
      if (total > EXAM_TOTAL_MAX_BYTES) {
        throw new HttpError("Os arquivos juntos passam de 80 MB.", 422);
      }
      // o tipo vale pela assinatura do arquivo, não pelo que o browser disse
      const start = await readObjectStart(file.key, 16);
      const contentType: AllowedType | null =
        start.subarray(0, 5).toString("latin1") === "%PDF-"
          ? "application/pdf"
          : (detectImageType(start) as AllowedType | null);
      if (!contentType) {
        throw new HttpError(`"${file.name}" não é PDF nem imagem.`, 422);
      }
      checked.push({ key: file.key, name: file.name, size: head.size, contentType, role: file.role });
    }
  } catch (error) {
    await Promise.all(input.files.map((file) => deleteObject(file.key)));
    throw error;
  }

  const id = randomUUID();
  const files: ExamFile[] = [];
  for (const [index, file] of checked.entries()) {
    const key = `exam-submissions/${userId}/${id}/${index + 1}.${ALLOWED[file.contentType]}`;
    await copyObject(file.key, key, file.contentType);
    await deleteObject(file.key);
    files.push({ ...file, key });
  }

  return prisma.examSubmission.create({
    data: {
      userId,
      institution: input.institution,
      courseName: input.courseName,
      courseSlug: input.courseSlug || null,
      examLabel: input.examLabel,
      hasAnswerKey: input.hasAnswerKey,
      notes: input.notes || null,
      files,
    },
    select: { id: true },
  });
}

export async function listMyExamSubmissions(userId: string) {
  return prisma.examSubmission.findMany({
    where: { userId },
    orderBy: { createdAt: "desc" },
    take: 50,
    select: {
      id: true,
      institution: true,
      courseName: true,
      examLabel: true,
      hasAnswerKey: true,
      status: true,
      adminNote: true,
      createdAt: true,
    },
  });
}

// ---------------------------------------------------------------------------
// Equipe
// ---------------------------------------------------------------------------

export async function listExamSubmissionsForAdmin(status?: ExamSubmissionStatus) {
  const [rows, counts] = await Promise.all([
    prisma.examSubmission.findMany({
      where: status ? { status } : { status: { in: ["PENDING", "IN_REVIEW"] } },
      orderBy: { createdAt: status === "PENDING" || !status ? "asc" : "desc" },
      take: 100,
      include: { user: { select: { name: true, handle: true, email: true } } },
    }),
    prisma.examSubmission.groupBy({ by: ["status"], _count: { _all: true } }),
  ]);
  return {
    rows: rows.map((row) => ({
      ...row,
      files: (row.files as unknown as ExamFile[]).map(({ name, size, contentType, role }) => ({
        name,
        size,
        contentType,
        role,
      })),
    })),
    counts: Object.fromEntries(counts.map((item) => [item.status, item._count._all])) as Partial<
      Record<ExamSubmissionStatus, number>
    >,
  };
}

export const examReviewSchema = z.object({
  status: z.enum(["PENDING", "IN_REVIEW", "PUBLISHED", "REJECTED"]),
  adminNote: z.string().trim().max(1000, "Use até 1000 caracteres no recado.").nullish(),
});

export async function reviewExamSubmission(
  adminId: string,
  id: string,
  input: z.infer<typeof examReviewSchema>,
) {
  const found = await prisma.examSubmission.findUnique({ where: { id }, select: { id: true } });
  if (!found) throw new HttpError("Envio não encontrado.", 404);
  return prisma.examSubmission.update({
    where: { id },
    data: {
      status: input.status,
      ...(input.adminNote !== undefined ? { adminNote: input.adminNote || null } : {}),
      reviewedById: adminId,
      reviewedAt: new Date(),
    },
    select: { id: true, status: true, adminNote: true },
  });
}

/** URL curta para a equipe abrir um dos arquivos do envio. */
export async function examFileUrl(id: string, index: number) {
  const row = await prisma.examSubmission.findUnique({ where: { id }, select: { files: true } });
  const file = row ? (row.files as unknown as ExamFile[])[index] : undefined;
  if (!file) throw new HttpError("Arquivo não encontrado.", 404);
  return createDownloadUrl(file.key, file.name);
}
