import { apiRoute } from "@/lib/api-route";
import { deleteGroupMessage } from "@/server/groups";

type Params = { params: Promise<{ id: string; messageId: string }> };

export async function DELETE(request: Request, { params }: Params) {
  const { id, messageId } = await params;
  return apiRoute(request, { scope: "groups", limit: { limit: 30, windowMs: 60_000 } }, (user) =>
    deleteGroupMessage(user.id, id, messageId),
  );
}
