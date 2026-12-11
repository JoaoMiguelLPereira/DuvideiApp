import { z } from "zod";

import { apiRoute } from "@/lib/api-route";
import { deleteAccount } from "@/server/account-data";

const schema = z.object({
  password: z.string().max(200).optional(),
  handle: z.string().max(60).optional(),
});

/** Exclui a conta e tudo o que é dela (LGPD, art. 18, VI). */
export function DELETE(request: Request) {
  return apiRoute(
    request,
    // poucas tentativas: com senha, isto também é um ponto de adivinhação
    { scope: "account-delete", schema, limit: { limit: 5, windowMs: 15 * 60_000 } },
    async (user, body) => {
      await deleteAccount(user.id, body);
      return { ok: true };
    },
  );
}
