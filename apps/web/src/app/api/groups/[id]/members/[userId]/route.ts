import { apiRoute } from "@/lib/api-route";
import { removeMember } from "@/server/groups";

type Params = { params: Promise<{ id: string; userId: string }> };

export async function DELETE(request: Request, { params }: Params) {
  const { id, userId } = await params;
  return apiRoute(request, { scope: "groups", limit: { limit: 30, windowMs: 60_000 } }, (user) =>
    removeMember(user.id, id, userId),
  );
}
