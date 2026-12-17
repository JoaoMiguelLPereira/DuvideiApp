import { apiRoute, HttpError } from "@/lib/api-route";
import { isAdmin } from "@/lib/session";
import { examReviewSchema, reviewExamSubmission } from "@/server/exam-submissions";

type Params = { params: Promise<{ id: string }> };

/** A equipe muda o status do envio e deixa um recado para o aluno. */
export async function PATCH(request: Request, { params }: Params) {
  const { id } = await params;
  return apiRoute(
    request,
    { scope: "admin-exam-submissions", schema: examReviewSchema, limit: { limit: 120, windowMs: 60_000 } },
    (user, body) => {
      if (!isAdmin(user)) throw new HttpError("Sem permissão.", 403);
      return reviewExamSubmission(user.id, id, body);
    },
  );
}
