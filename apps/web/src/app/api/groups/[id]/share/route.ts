import { z } from "zod";

import { apiRoute } from "@/lib/api-route";
import { setShareStudyTime } from "@/server/groups";

type Params = { params: Promise<{ id: string }> };

export async function PATCH(request: Request, { params }: Params) {
  const { id } = await params;
  return apiRoute(
    request,
    { scope: "groups", schema: z.object({ share: z.boolean() }), limit: { limit: 30, windowMs: 60_000 } },
    (user, body) => setShareStudyTime(user.id, id, body.share),
  );
}
