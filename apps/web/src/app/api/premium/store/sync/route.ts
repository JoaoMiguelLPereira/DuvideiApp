import { apiRoute, HttpError } from "@/lib/api-route";
import { revenueCatConfigured } from "@/server/revenuecat";
import { syncStoreSubscriptions } from "@/server/store-subscriptions";

/** Sincroniza as assinaturas do usuário com o RevenueCat após compra ou restauração no app. */
export async function POST(request: Request) {
  return apiRoute(
    request,
    {
      scope: "premium-store-sync",
      limit: { limit: 10, windowMs: 10 * 60_000 },
    },
    async (user) => {
      if (!revenueCatConfigured()) {
        throw new HttpError("Compras pelo app indisponíveis agora.", 503);
      }
      try {
        return await syncStoreSubscriptions(user.id);
      } catch (error) {
        console.error("[premium/revenuecat]", error);
        throw new HttpError(
          "Não foi possível confirmar sua assinatura na loja. Tente de novo.",
          502,
        );
      }
    },
  );
}
