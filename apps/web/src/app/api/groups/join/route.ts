import { z } from "zod";

import { inviteCodeSchema } from "@respondeaki/core";

import { apiRoute } from "@/lib/api-route";
import { joinGroup } from "@/server/groups";

export async function POST(request: Request) {
  return apiRoute(
    request,
    { scope: "groups-join", schema: z.object({ code: inviteCodeSchema }), limit: { limit: 20, windowMs: 10 * 60_000 } },
    (user, body) => joinGroup(user.id, body.code),
  );
}
