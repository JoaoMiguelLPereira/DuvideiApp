import { NextResponse } from "next/server";

import { createFeedPostSchema, MAX_FEED_PHOTO_BYTES } from "@respondeaki/core";
import { prisma } from "@respondeaki/db";

import { rateLimit } from "@/lib/rate-limit";
import { requireVerifiedUser } from "@/lib/session";
import { createFeedPost, FeedError } from "@/server/feed";
import { getStudyStreak, STREAK_MIN_SECONDS } from "@/server/streak";
import { publishBlockMessage } from "@/server/publish-guard";

/** multipart/form-data: sessionId?, text?, photo?, photoWidth?, photoHeight? */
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

  const limiter = rateLimit(`feed-post:${user.id}`, {
    limit: 15,
    windowMs: 10 * 60_000,
  });
  if (!limiter.allowed) {
    return NextResponse.json(
      { error: `Calma! Tente de novo em ${limiter.retryAfterSeconds}s.` },
      { status: 429, headers: { "Retry-After": String(limiter.retryAfterSeconds) } },
    );
  }

  // recusa antes de ler o corpo (folga para o texto e os campos)
  const length = Number(request.headers.get("content-length") ?? 0);
  if (length > MAX_FEED_PHOTO_BYTES + 16 * 1024) {
    return NextResponse.json(
      { error: "A foto é grande demais." },
      { status: 413 },
    );
  }

  const form = await request.formData().catch(() => null);
  if (!form) {
    return NextResponse.json({ error: "Dados inválidos." }, { status: 422 });
  }

  const parsed = createFeedPostSchema.safeParse({
    kind: form.get("kind") || undefined,
    sessionId: form.get("sessionId") || undefined,
    text: form.get("text") || undefined,
    photoWidth: form.get("photoWidth") || undefined,
    photoHeight: form.get("photoHeight") || undefined,
  });

  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message ?? "Dados inválidos." },
      { status: 422 },
    );
  }

  const file = form.get("photo");
  const photo =
    file instanceof File && file.size > 0
      ? Buffer.from(await file.arrayBuffer())
      : null;

  try {
    const post = await createFeedPost(user.id, parsed.data, photo);
    // sessão de 10 min ou mais postada: o fogo do dia acendeu
    let fire: { streak: number } | null = null;
    if (parsed.data.sessionId) {
      const session = await prisma.studySession.findUnique({
        where: { id: parsed.data.sessionId },
        select: { durationSeconds: true },
      });
      if ((session?.durationSeconds ?? 0) >= STREAK_MIN_SECONDS) {
        const streak = await getStudyStreak(user.id);
        if (streak.litToday) fire = { streak: streak.streak };
      }
    }
    return NextResponse.json({ ...post, fire }, { status: 201 });
  } catch (error) {
    if (error instanceof FeedError) {
      return NextResponse.json(
        { error: error.message },
        { status: error.status },
      );
    }

    console.error("[api/feed]", error);
    return NextResponse.json(
      { error: "Erro interno ao publicar." },
      { status: 500 },
    );
  }
}
