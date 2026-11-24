import { NextResponse } from "next/server";

import { readAvatar } from "@/server/avatars";

type Params = { params: Promise<{ handle: string }> };

/** Foto de perfil — pública, como o próprio perfil. */
export async function GET(_request: Request, { params }: Params) {
  const { handle } = await params;
  const avatar = await readAvatar(handle.toLowerCase());

  if (!avatar) {
    return NextResponse.json({ error: "Sem foto." }, { status: 404 });
  }

  return new Response(new Uint8Array(avatar.bytes), {
    headers: {
      "Content-Type": avatar.type,
      "Cache-Control": "public, max-age=86400",
      "X-Content-Type-Options": "nosniff",
    },
  });
}
