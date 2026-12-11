import { NextResponse } from "next/server";

import { createHighlightSchema, MAX_FEED_PHOTO_BYTES } from "@respondeaki/core";

import { rateLimit } from "@/lib/rate-limit";
import { requireVerifiedUser } from "@/lib/session";
import { createHighlight, HighlightError } from "@/server/highlights";
import { publishBlockMessage } from "@/server/publish-guard";

/** multipart/form-data: photo, photoWidth, photoHeight, kind?, caption? */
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

  const blocked = await publishBlockMessage(user.id);
  if (blocked) return NextResponse.json({ error: blocked }, { status: 403 });

  const limiter = rateLimit(`highlights:${user.id}`, {
    limit: 10,
    windowMs: 10 * 60_000,
  });
  if (!limiter.allowed) {
    return NextResponse.json(
      { error: `Calma! Tente de novo em ${limiter.retryAfterSeconds}s.` },
      { status: 429, headers: { "Retry-After": String(limiter.retryAfterSeconds) } },
    );
  }

  // recusa antes de ler o corpo (folga para a legenda e os campos)
  const length = Number(request.headers.get("content-length") ?? 0);
  if (length > MAX_FEED_PHOTO_BYTES + 16 * 1024) {
    return NextResponse.json({ error: "A foto é grande demais." }, { status: 413 });
  }

  const form = await request.formData().catch(() => null);
  if (!form) {
    return NextResponse.json({ error: "Dados inválidos." }, { status: 422 });
  }

  const parsed = createHighlightSchema.safeParse({
    kind: form.get("kind") || undefined,
    caption: form.get("caption") || undefined,
    photoWidth: form.get("photoWidth"),
    photoHeight: form.get("photoHeight"),
  });
  const file = form.get("photo");
  if (!parsed.success || !(file instanceof File) || file.size === 0) {
    return NextResponse.json(
      {
        error: parsed.success
          ? "Escolha uma foto."
          : (parsed.error.issues[0]?.message ?? "Dados inválidos."),
      },
      { status: 422 },
    );
  }

  try {
    const highlight = await createHighlight(
      user.id,
      parsed.data,
      Buffer.from(await file.arrayBuffer()),
    );
    return NextResponse.json(highlight, { status: 201 });
  } catch (error) {
    if (error instanceof HighlightError) {
      return NextResponse.json({ error: error.message }, { status: error.status });
    }
    console.error("[api/me/highlights]", error);
    return NextResponse.json({ error: "Erro interno ao enviar." }, { status: 500 });
  }
}
