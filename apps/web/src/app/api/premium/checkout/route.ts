import { premiumCheckoutSchema } from "@respondeaki/core";

import { apiRoute } from "@/lib/api-route";
import { createPremiumCheckout } from "@/server/premium-payments";

/** Gera a cobrança (ou a assinatura mensal) no Asaas e devolve o link de pagamento. */
export async function POST(request: Request) {
  return apiRoute(
    request,
    {
      scope: "premium-checkout",
      schema: premiumCheckoutSchema,
      limit: { limit: 5, windowMs: 10 * 60_000 },
    },
    (user, body) => createPremiumCheckout(user.id, body.plan, body.cpfCnpj),
  );
}
