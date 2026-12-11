import { createGroupSchema } from "@respondeaki/core";

import { apiRoute } from "@/lib/api-route";
import { createGroup } from "@/server/groups";

export async function POST(request: Request) {
  return apiRoute(
    request,
    { publishes: true, scope: "groups-create", schema: createGroupSchema, limit: { limit: 5, windowMs: 10 * 60_000 } },
    (user, body) => createGroup(user.id, body),
  );
}
