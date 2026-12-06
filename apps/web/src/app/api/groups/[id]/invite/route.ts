import { apiRoute } from "@/lib/api-route";
import { regenerateInvite } from "@/server/groups";

type Params = { params: Promise<{ id: string }> };

/** Troca o código do convite: o link antigo para de funcionar. */
export async function POST(request: Request, { params }: Params) {
  const { id } = await params;
  return apiRoute(request, { scope: "groups-invite", limit: { limit: 10, windowMs: 60_000 } }, (user) =>
    regenerateInvite(user.id, id),
  );
}
