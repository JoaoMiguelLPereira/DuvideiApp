import { z } from "zod";

import { apiRoute, HttpError } from "@/lib/api-route";
import { isModerator } from "@/lib/session";
import { deleteModerationTask, setModerationTaskDone } from "@/server/moderation-tasks";

type Params = { params: Promise<{ id: string }> };

/** Marca ou desmarca a pendência como resolvida. */
export async function PATCH(request: Request, { params }: Params) {
  const { id } = await params;
  return apiRoute(
    request,
    { scope: "admin-tasks", schema: z.object({ done: z.boolean() }) },
    async (user, body) => {
      if (!isModerator(user)) throw new HttpError("Sem permissão.", 403);
      await setModerationTaskDone(id, user.id, body.done);
    },
  );
}

export async function DELETE(request: Request, { params }: Params) {
  const { id } = await params;
  return apiRoute(request, { scope: "admin-tasks" }, async (user) => {
    if (!isModerator(user)) throw new HttpError("Sem permissão.", 403);
    await deleteModerationTask(id);
  });
}
