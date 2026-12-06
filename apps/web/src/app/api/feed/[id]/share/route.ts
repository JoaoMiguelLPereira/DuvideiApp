import { apiRoute } from "@/lib/api-route";
import { getStickerStats } from "@/server/share-stickers";

type Params = { params: Promise<{ id: string }> };

/** Números das etiquetas de compartilhar: só para quem publicou. */
export async function GET(request: Request, { params }: Params) {
  const { id } = await params;
  return apiRoute(
    request,
    { scope: "api/feed/:id/share", limit: { limit: 60, windowMs: 60_000 } },
    (user) => getStickerStats(id, user.id),
  );
}
