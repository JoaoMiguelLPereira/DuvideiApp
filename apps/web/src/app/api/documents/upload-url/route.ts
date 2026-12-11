import { randomUUID } from "node:crypto";

import { NextResponse } from "next/server";
import { z } from "zod";

import { uploadRequestSchema } from "@respondeaki/core";

import { rateLimit, clientIp } from "@/lib/rate-limit";
import { requireVerifiedUser } from "@/lib/session";
import { createUploadUrl } from "@/lib/storage";

/**
 * Passo 1 do upload: o browser recebe uma URL assinada e envia o arquivo
 * direto para o MinIO/R2. O binário nunca passa pelo servidor Next.
 */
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

  // teto de URLs assinadas por IP: evita gerar presigns em massa para o storage
  const limiter = rateLimit(`upload-url:${clientIp(request.headers)}`, {
    limit: 30,
    windowMs: 60 * 60 * 1000,
  });
  if (!limiter.allowed) {
    return NextResponse.json(
      { error: "Muitos envios. Tente de novo mais tarde." },
      { status: 429, headers: { "Retry-After": String(limiter.retryAfterSeconds) } },
    );
  }

  const body = await request.json().catch(() => null);
  const parsed = uploadRequestSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json(
      {
        error: "Arquivo inválido.",
        details: z.flattenError(parsed.error).fieldErrors,
      },
      { status: 422 },
    );
  }

  const fileKey = `uploads/${user.id}/${randomUUID()}.pdf`;
  const uploadUrl = await createUploadUrl(
    fileKey,
    "application/pdf",
    parsed.data.size,
  );

  return NextResponse.json({ uploadUrl, fileKey, expiresInSeconds: 600 });
}
