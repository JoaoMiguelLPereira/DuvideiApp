import { NextResponse } from "next/server";

import { getPublicProfile } from "@/server/study";

type Params = { params: Promise<{ handle: string }> };

/** Perfil público por @handle — usado pelo app mobile e pela página /u/[handle]. */
export async function GET(_request: Request, { params }: Params) {
  const { handle } = await params;
  const profile = await getPublicProfile(handle.toLowerCase());

  if (!profile) {
    return NextResponse.json({ error: "Perfil não encontrado." }, { status: 404 });
  }

  return NextResponse.json(profile);
}
