import { NextResponse } from "next/server";

import { getCurrentUser, isModerator } from "@/lib/session";
import { canSeeFeedPost, readFeedPhoto } from "@/server/feed";

type Params = { params: Promise<{ id: string }> };

/** Foto do feed — só para quem está logado, como o próprio feed. */
export async function GET(_request: Request, { params }: Params) {
  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json({ error: "Não autenticado." }, { status: 401 });
  }

  const { id } = await params;
  // escondida pela moderação: só o autor e moderadores
  if (!(await canSeeFeedPost(id, { id: user.id, moderator: isModerator(user) }))) {
    return NextResponse.json({ error: "Sem foto." }, { status: 404 });
  }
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
