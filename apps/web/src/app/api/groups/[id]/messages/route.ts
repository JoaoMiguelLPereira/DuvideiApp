import { groupMessageSchema } from "@respondeaki/core";

import { apiRoute } from "@/lib/api-route";
import { postGroupMessage } from "@/server/groups";

type Params = { params: Promise<{ id: string }> };

export async function POST(request: Request, { params }: Params) {
  const { id } = await params;
  return apiRoute(
    request,
    { publishes: true, scope: "groups-message", schema: groupMessageSchema, limit: { limit: 20, windowMs: 60_000 } },
    (user, body) => postGroupMessage(user.id, id, body.text),
  );
}
