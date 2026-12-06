import { apiRoute } from "@/lib/api-route";
import { leaveGroup } from "@/server/groups";

type Params = { params: Promise<{ id: string }> };

export async function POST(request: Request, { params }: Params) {
  const { id } = await params;
  return apiRoute(request, { scope: "groups", limit: { limit: 30, windowMs: 60_000 } }, (user) =>
    leaveGroup(user.id, id),
  );
}
