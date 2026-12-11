import { z } from "zod";

import { apiRoute, HttpError } from "@/lib/api-route";
import { isModerator } from "@/lib/session";
import { createModerationTask } from "@/server/moderation-tasks";

const schema = z.object({
  title: z.string().trim().min(1, "Escreva o que falta fazer.").max(200, "Use até 200 caracteres."),
  notes: z.string().trim().max(2000, "Use até 2000 caracteres nos detalhes.").nullish(),
});

/** Nova pendência da equipe. */
export function POST(request: Request) {
  return apiRoute(
    request,
    { scope: "admin-tasks", schema, limit: { limit: 60, windowMs: 60_000 } },
    async (user, body) => {
      if (!isModerator(user)) throw new HttpError("Sem permissão.", 403);
      return createModerationTask(user.id, body);
    },
  );
}
