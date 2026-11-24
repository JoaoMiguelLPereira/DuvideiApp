import { NextResponse } from "next/server";

import { getCurrentUser } from "@/lib/session";
import { readFeedPhoto } from "@/server/feed";

type Params = { params: Promise<{ id: string }> };

/** Foto do feed — só para quem está logado, como o próprio feed. */
export async function GET(_request: Request, { params }: Params) {
  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json({ error: "Não autenticado." }, { status: 401 });
  }

  const { id } = await params;
  const photo = await readFeedPhoto(id);

  if (!photo) {
    return NextResponse.json({ error: "Sem foto." }, { status: 404 });
  }

  return new Response(new Uint8Array(photo.bytes), {
    headers: {
      "Content-Type": photo.contentType,
      "Cache-Control": "private, max-age=86400",
      "X-Content-Type-Options": "nosniff",
    },
  });
}
