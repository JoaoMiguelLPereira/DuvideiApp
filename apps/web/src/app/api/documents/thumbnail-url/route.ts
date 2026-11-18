import { randomUUID } from "node:crypto";

import { NextResponse } from "next/server";

import { getCurrentUser } from "@/lib/session";
import { createUploadUrl } from "@/lib/storage";

/** URL assinada para o browser enviar a thumbnail (webp) da 1ª página. */
export async function POST() {
  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json({ error: "Não autenticado." }, { status: 401 });
  }

  const fileKey = `uploads/${user.id}/${randomUUID()}.webp`;
  const uploadUrl = await createUploadUrl(fileKey, "image/webp");

  return NextResponse.json({ uploadUrl, fileKey, expiresInSeconds: 600 });
}
