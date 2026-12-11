import { deletionRequestSchema } from "@respondeaki/core";

import { apiRoute, HttpError } from "@/lib/api-route";
import { isModerator } from "@/lib/session";
import { requestAccountDeletion } from "@/server/sanctions";

type Params = { params: Promise<{ id: string }> };

/** Moderador pede para um admin excluir a conta. */
export async function POST(request: Request, { params }: Params) {
  const { id } = await params;
  return apiRoute(
    request,
    { scope: "moderation-deletion", schema: deletionRequestSchema, limit: { limit: 20, windowMs: 60 * 60_000 } },
    async (user, body) => {
      if (!isModerator(user)) throw new HttpError("Sem permissão.", 403);
      await requestAccountDeletion(user, id, body.reason);
    },
  );
}
