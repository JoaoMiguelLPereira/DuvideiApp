import { createStudyBlocksSchema } from "@respondeaki/core";

import { apiRoute } from "@/lib/api-route";
import { clearStudyBlocks, createStudyBlocks } from "@/server/study-blocks";

const limit = { limit: 60, windowMs: 60_000 };

export async function POST(request: Request) {
  return apiRoute(request, { scope: "study-blocks", schema: createStudyBlocksSchema, limit }, (user, body) =>
    createStudyBlocks(user.id, body),
  );
}

/** Apaga o cronograma inteiro. */
export async function DELETE(request: Request) {
  return apiRoute(request, { scope: "study-blocks", limit }, (user) => clearStudyBlocks(user.id));
}
