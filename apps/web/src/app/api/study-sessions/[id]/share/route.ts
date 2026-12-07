import { apiRoute } from "@/lib/api-route";
import { getSessionStickerStats } from "@/server/share-stickers";

type Params = { params: Promise<{ id: string }> };

/** Números das etiquetas de compartilhar a partir de uma sessão da própria pessoa. */
export async function GET(request: Request, { params }: Params) {
  const { id } = await params;
  return apiRoute(
    request,
    { scope: "api/study-sessions/:id/share", limit: { limit: 60, windowMs: 60_000 } },
    (user) => getSessionStickerStats(id, user.id),
  );
}
