import { apiRoute } from "@/lib/api-route";
import { startPremiumTrial } from "@/server/premium-trial";

/** Ativa o teste grátis do premium (uma vez por conta). */
export async function POST(request: Request) {
  return apiRoute(
    request,
    { scope: "premium-trial", limit: { limit: 5, windowMs: 10 * 60_000 } },
    (user) => startPremiumTrial(user.id),
  );
}
