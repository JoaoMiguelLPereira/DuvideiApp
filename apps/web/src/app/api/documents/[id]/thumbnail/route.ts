import { NextResponse } from "next/server";

import { requireVerifiedUser } from "@/lib/session";
import { getDocumentThumbnail } from "@/server/documents";

type Params = { params: Promise<{ id: string }> };

export async function GET(_request: Request, { params }: Params) {
  const auth = await requireVerifiedUser();
  if (!auth.ok) {
    return NextResponse.json(
      {
        error:
          auth.reason === "unauthenticated"
            ? "Não autenticado."
            : "Confirme seu e-mail antes.",
      },
      { status: auth.reason === "unauthenticated" ? 401 : 403 },
    );
  }
  const user = auth.user;

  const { id } = await params;
  const result = await getDocumentThumbnail(id, user.id);

  if (!result) {
    return NextResponse.json(
      { error: "Thumbnail não encontrada." },
      { status: 404 },
    );
  }

  const bytes = result.buffer;

  return new Response(new Uint8Array(bytes), {
    headers: {
      "Content-Type": "image/webp",
      "Content-Length": String(bytes.byteLength),
      "Cache-Control": "private, max-age=31536000, immutable",
      "X-Content-Type-Options": "nosniff",
    },
  });
}
