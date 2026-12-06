import { z } from "zod";

import { apiRoute, HttpError } from "@/lib/api-route";
import { isModerator } from "@/lib/session";
import { setFeedbackResolved } from "@/server/feedback";

type Params = { params: Promise<{ id: string }> };

export async function PATCH(request: Request, { params }: Params) {
  const { id } = await params;
  return apiRoute(request, { scope: "admin-feedback", schema: z.object({ resolved: z.boolean() }) }, async (user, body) => {
    if (!isModerator(user)) throw new HttpError("Sem permissão.", 403);
    await setFeedbackResolved(id, body.resolved);
  });
}
