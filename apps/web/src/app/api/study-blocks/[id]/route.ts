import { updateStudyBlockSchema } from "@respondeaki/core";

import { apiRoute } from "@/lib/api-route";
import { deleteStudyBlock, updateStudyBlock } from "@/server/study-blocks";

type Params = { params: Promise<{ id: string }> };
const limit = { limit: 60, windowMs: 60_000 };

export async function PATCH(request: Request, { params }: Params) {
  const { id } = await params;
  return apiRoute(request, { scope: "study-blocks", schema: updateStudyBlockSchema, limit }, (user, body) =>
    updateStudyBlock(user.id, id, body),
  );
}

export async function DELETE(request: Request, { params }: Params) {
  const { id } = await params;
  return apiRoute(request, { scope: "study-blocks", limit }, (user) => deleteStudyBlock(user.id, id));
}
