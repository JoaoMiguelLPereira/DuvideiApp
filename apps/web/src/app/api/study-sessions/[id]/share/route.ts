import { apiRoute } from "@/lib/api-route";
import { getSessionStickerStats } from "@/server/share-stickers";

type Params = { params: Promise<{ id: string }> };

/** Números das etiquetas de uma sessão, publicada ou não: só para o dono. */
export async function GET(request: Request, { params }: Params) {
  const { id } = await params;
  return apiRoute(
    request,
    { scope: "api/study-sessions/:id/share", limit: { limit: 60, windowMs: 60_000 } },
    (user) => getSessionStickerStats(id, user.id),
  );
}
