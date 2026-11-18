import { randomUUID } from "node:crypto";

import { NextResponse } from "next/server";
import { z } from "zod";

import { uploadRequestSchema } from "@respondeaki/core";

import { getCurrentUser } from "@/lib/session";
import { createUploadUrl } from "@/lib/storage";

/**
 * Passo 1 do upload: o browser recebe uma URL assinada e envia o arquivo
 * direto para o MinIO/R2. O binário nunca passa pelo servidor Next.
 */
export async function POST(request: Request) {
  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json({ error: "Não autenticado." }, { status: 401 });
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
  const uploadUrl = await createUploadUrl(fileKey);

  return NextResponse.json({ uploadUrl, fileKey, expiresInSeconds: 600 });
}
