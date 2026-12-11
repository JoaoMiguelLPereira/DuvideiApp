import { liftSanctionSchema, sanctionSchema } from "@respondeaki/core";

import { apiRoute, HttpError } from "@/lib/api-route";
import { isModerator } from "@/lib/session";
import { applySanction, liftSanction } from "@/server/sanctions";

type Params = { params: Promise<{ id: string }> };

const limit = { limit: 30, windowMs: 60_000 };

/** Silencia ou restringe a conta por um prazo. */
export async function POST(request: Request, { params }: Params) {
  const { id } = await params;
  return apiRoute(request, { scope: "moderation-sanction", schema: sanctionSchema, limit }, async (user, body) => {
    if (!isModerator(user)) throw new HttpError("Sem permissão.", 403);
    await applySanction(user, id, body);
  });
}

/** Retira o silêncio ou a restrição antes do prazo. */
export async function DELETE(request: Request, { params }: Params) {
  const { id } = await params;
  return apiRoute(request, { scope: "moderation-sanction", schema: liftSanctionSchema, limit }, async (user, body) => {
    if (!isModerator(user)) throw new HttpError("Sem permissão.", 403);
    await liftSanction(user, id, body.kind);
  });
}
