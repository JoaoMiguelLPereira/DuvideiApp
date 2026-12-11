import { deletionRequestSchema } from "@respondeaki/core";

import { apiRoute } from "@/lib/api-route";
import { deleteAccountByModeration } from "@/server/sanctions";

type Params = { params: Promise<{ id: string }> };

/** Admin exclui a conta direto (o motivo vai para o histórico). */
export async function DELETE(request: Request, { params }: Params) {
  const { id } = await params;
  return apiRoute(
    request,
    { scope: "moderation-delete", schema: deletionRequestSchema, limit: { limit: 20, windowMs: 60 * 60_000 } },
    (user, body) => deleteAccountByModeration(user, id, body.reason),
  );
}
