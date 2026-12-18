import { apiRoute } from "@/lib/api-route";
import { createExamUploadUrl, examUploadSchema } from "@/server/exam-submissions";

/** Passo 1 do envio de prova: URL assinada para cada arquivo (PDF ou foto). */
export function POST(request: Request) {
  return apiRoute(
    request,
    {
      scope: "exam-submissions-upload",
      schema: examUploadSchema,
      limit: { limit: 60, windowMs: 60 * 60 * 1000 },
    },
    (user, body) => createExamUploadUrl(user.id, body),
  );
}
