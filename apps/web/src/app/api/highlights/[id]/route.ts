import { NextResponse } from "next/server";

import { getCurrentUser, isModerator } from "@/lib/session";
import {
  deleteHighlight,
  HighlightError,
  readHighlight,
} from "@/server/highlights";

type Params = { params: Promise<{ id: string }> };

/** A imagem — pública, como o resto do perfil. */
export async function GET(_request: Request, { params }: Params) {
  const { id } = await params;
  const photo = await readHighlight(id);
  if (!photo) {
    return NextResponse.json({ error: "Sem foto." }, { status: 404 });
  }

  return new Response(new Uint8Array(photo.bytes), {
    headers: {
      "Content-Type": photo.contentType,
      // o id muda a cada envio, então a imagem de um id nunca muda
      "Cache-Control": "public, max-age=31536000, immutable",
      "X-Content-Type-Options": "nosniff",
    },
  });
}

export async function DELETE(_request: Request, { params }: Params) {
  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json({ error: "Não autenticado." }, { status: 401 });
  }

  const { id } = await params;
  try {
    await deleteHighlight(id, { id: user.id, moderator: isModerator(user) });
    return NextResponse.json({ ok: true });
  } catch (error) {
    if (error instanceof HighlightError) {
      return NextResponse.json({ error: error.message }, { status: error.status });
    }
    console.error("[api/highlights/:id]", error);
    return NextResponse.json({ error: "Erro interno ao apagar." }, { status: 500 });
  }
}
