import { apiRoute } from "@/lib/api-route";
import {
  createExamSubmission,
  examSubmissionSchema,
} from "@/server/exam-submissions";

/** Passo 2: registra a prova enviada para a equipe. */
export function POST(request: Request) {
  return apiRoute(
    request,
    {
      scope: "exam-submissions",
      schema: examSubmissionSchema,
      limit: { limit: 10, windowMs: 60 * 60 * 1000 },
    },
    (user, body) => createExamSubmission(user.id, body),
  );
}
