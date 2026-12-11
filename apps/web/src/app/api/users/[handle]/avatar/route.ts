import { NextResponse } from "next/server";

import { readAvatar } from "@/server/avatars";

type Params = { params: Promise<{ handle: string }> };

/** Foto de perfil — pública, como o próprio perfil. */
/**
 * As URLs que o site monta levam `?v=<updatedAt>` e mudam quando o perfil
 * muda: com a versão, a foto pode ficar no cache para sempre. Sem ela (link
 * velho ou digitado), vale por um dia.
 */
const VERSIONED_CACHE = "public, max-age=31536000, immutable";
const UNVERSIONED_CACHE = "public, max-age=86400";

export async function GET(request: Request, { params }: Params) {
  const { handle } = await params;
  const avatar = await readAvatar(handle.toLowerCase());

  if (!avatar) {
    return NextResponse.json({ error: "Sem foto." }, { status: 404 });
  }

  return new Response(new Uint8Array(avatar.bytes), {
    headers: {
      "Content-Type": avatar.type,
      "Cache-Control": new URL(request.url).searchParams.has("v")
        ? VERSIONED_CACHE
        : UNVERSIONED_CACHE,
      "X-Content-Type-Options": "nosniff",
    },
  });
}
