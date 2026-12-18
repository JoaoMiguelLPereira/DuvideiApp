import { apiRoute } from "@/lib/api-route";
import { blockUser, unblockUser } from "@/server/blocks";

type Context = { params: Promise<{ handle: string }> };

/** Bloqueia o usuário informado na URL. */
export async function PUT(request: Request, { params }: Context) {
  const { handle } = await params;
  return apiRoute(
    request,
    {
      scope: "user-block",
      limit: { limit: 30, windowMs: 10 * 60_000 },
    },
    async (user) => {
      await blockUser(user.id, decodeURIComponent(handle));
      return { blocked: true };
    },
  );
}

/** Desbloqueia o usuário informado na URL. */
export async function DELETE(request: Request, { params }: Context) {
  const { handle } = await params;
  return apiRoute(
    request,
    {
      scope: "user-unblock",
      limit: { limit: 30, windowMs: 10 * 60_000 },
    },
    async (user) => {
      await unblockUser(user.id, decodeURIComponent(handle));
      return { blocked: false };
    },
  );
}
