import { updateGroupSchema } from "@respondeaki/core";

import { apiRoute } from "@/lib/api-route";
import { deleteGroup, updateGroup } from "@/server/groups";

type Params = { params: Promise<{ id: string }> };
const limit = { limit: 30, windowMs: 60_000 };

export async function PATCH(request: Request, { params }: Params) {
  const { id } = await params;
  return apiRoute(request, { scope: "groups", schema: updateGroupSchema, limit }, (user, body) =>
    updateGroup(user.id, id, body),
  );
}

export async function DELETE(request: Request, { params }: Params) {
  const { id } = await params;
  return apiRoute(request, { scope: "groups", limit }, (user) => deleteGroup(user.id, id));
}
