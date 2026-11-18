import { NextResponse } from "next/server";

import { getCurrentUser } from "@/lib/session";
import { getDocumentThumbnail } from "@/server/documents";

type Params = { params: Promise<{ id: string }> };

export async function GET(_request: Request, { params }: Params) {
  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json({ error: "Não autenticado." }, { status: 401 });
  }

  const { id } = await params;
  const result = await getDocumentThumbnail(id, user.id);

  if (!result) {
    return NextResponse.json(
      { error: "Thumbnail não encontrada." },
      { status: 404 },
    );
  }

  const bytes = result.buffer;
  const body = bytes.buffer.slice(
    bytes.byteOffset,
    bytes.byteOffset + bytes.byteLength,
  ) as ArrayBuffer;

  return new Response(body, {
    headers: {
      "Content-Type": "image/webp",
      "Content-Length": String(bytes.byteLength),
      "Cache-Control": "public, max-age=31536000, immutable",
      "X-Content-Type-Options": "nosniff",
    },
  });
}
