import { NextResponse } from "next/server";
import { z } from "zod";

import { getCurrentUser, isModerator } from "@/lib/session";
import { FeedError, setFeedPostHidden } from "@/server/feed";

type Params = { params: Promise<{ id: string }> };

const bodySchema = z.object({ hidden: z.boolean() });

/** Moderadores escondem ou liberam uma publicação. */
export async function PATCH(request: Request, { params }: Params) {
  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json({ error: "Não autenticado." }, { status: 401 });
  }
  if (!isModerator(user)) {
    return NextResponse.json({ error: "Sem permissão." }, { status: 403 });
  }

  const parsed = bodySchema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) {
    return NextResponse.json({ error: "Dados inválidos." }, { status: 422 });
  }

  const { id } = await params;
  try {
    await setFeedPostHidden(id, parsed.data.hidden);
    return NextResponse.json({ ok: true });
  } catch (error) {
    if (error instanceof FeedError) {
      return NextResponse.json({ error: error.message }, { status: error.status });
    }
    console.error("[api/feed/:id/visibility]", error);
    return NextResponse.json({ error: "Erro interno." }, { status: 500 });
  }
}
