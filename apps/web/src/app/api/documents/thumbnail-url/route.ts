import { randomUUID } from "node:crypto";

import { NextResponse } from "next/server";
import { z } from "zod";

import { MAX_THUMBNAIL_BYTES } from "@respondeaki/core";

import { clientIp, rateLimit } from "@/lib/rate-limit";
import { requireVerifiedUser } from "@/lib/session";
import { createUploadUrl } from "@/lib/storage";

const thumbnailRequestSchema = z.object({
  size: z
    .number()
    .int()
    .positive("Capa vazia.")
    .max(MAX_THUMBNAIL_BYTES, "A capa é grande demais."),
});

/** URL assinada para o browser enviar a thumbnail (webp) da 1ª página. */
export async function POST(request: Request) {
  const auth = await requireVerifiedUser();
  if (!auth.ok) {
    return NextResponse.json(
      {
        error:
          auth.reason === "unauthenticated"
            ? "Não autenticado."
            : "Confirme seu e-mail antes de publicar.",
      },
      { status: auth.reason === "unauthenticated" ? 401 : 403 },
    );
  }
  const user = auth.user;

  const ipLimit = rateLimit(`thumb-url:ip:${clientIp(request.headers)}`, {
    limit: 30,
    windowMs: 60 * 60 * 1000,
  });
  const userLimit = rateLimit(`thumb-url:user:${user.id}`, {
    limit: 30,
    windowMs: 60 * 60 * 1000,
  });
  if (!ipLimit.allowed || !userLimit.allowed) {
    const retryAfter = Math.max(
      ipLimit.retryAfterSeconds,
      userLimit.retryAfterSeconds,
    );
    return NextResponse.json(
      { error: "Muitos envios. Tente de novo mais tarde." },
      { status: 429, headers: { "Retry-After": String(retryAfter) } },
    );
  }

  const body = await request.json().catch(() => null);
  const parsed = thumbnailRequestSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message ?? "Capa inválida." },
      { status: 422 },
    );
  }

  const fileKey = `uploads/${user.id}/${randomUUID()}.webp`;
  const uploadUrl = await createUploadUrl(
    fileKey,
    "image/webp",
    parsed.data.size,
  );

  return NextResponse.json({ uploadUrl, fileKey, expiresInSeconds: 600 });
}
