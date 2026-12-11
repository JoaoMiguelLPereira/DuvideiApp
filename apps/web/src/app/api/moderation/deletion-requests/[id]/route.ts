import { decideDeletionSchema } from "@respondeaki/core";

import { apiRoute } from "@/lib/api-route";
import { decideDeletionRequest } from "@/server/sanctions";

type Params = { params: Promise<{ id: string }> };

/** Admin aprova (exclui a conta) ou recusa o pedido de um moderador. */
export async function PATCH(request: Request, { params }: Params) {
  const { id } = await params;
  return apiRoute(request, { scope: "moderation-deletion", schema: decideDeletionSchema }, (user, body) =>
    decideDeletionRequest(user, id, body.approve),
  );
}
