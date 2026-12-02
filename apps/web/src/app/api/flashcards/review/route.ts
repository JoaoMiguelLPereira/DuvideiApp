import { NextResponse } from "next/server";
import { z } from "zod";

import { FLASHCARD_RATINGS } from "@respondeaki/core";

import { resolveFlashcardDeckByToken } from "@/lib/content-paths";
import { clientIp, rateLimit } from "@/lib/rate-limit";
import { getCurrentUser } from "@/lib/session";
import { FlashcardError, reviewFlashcard } from "@/server/flashcards";

const bodySchema = z.object({
  course: z.string().regex(/^[0-9a-f]{64}$/),
  cardId: z.string().regex(/^[0-9a-f]{16}$/),
  rating: z.enum(FLASHCARD_RATINGS),
});

export async function POST(request: Request) {
  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json({ error: "Não autenticado." }, { status: 401 });
  }

  const ip = clientIp(request.headers);
  const userLimit = rateLimit(`flashcard-review:user:${user.id}`, {
    limit: 60,
    windowMs: 60_000,
  });
  const ipLimit = rateLimit(`flashcard-review:ip:${ip}`, {
    limit: 120,
    windowMs: 60_000,
  });
  if (!userLimit.allowed || !ipLimit.allowed) {
    const retryAfter = Math.max(
      userLimit.retryAfterSeconds,
      ipLimit.retryAfterSeconds,
    );
    return NextResponse.json(
      { error: "Muitas solicitações. Aguarde alguns segundos." },
      {
        status: 429,
        headers: {
          "Retry-After": String(retryAfter),
          "Cache-Control": "no-store",
        },
      },
    );
  }

  const parsed = bodySchema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) {
    return NextResponse.json({ error: "Dados inválidos." }, { status: 422 });
  }

  const deck = resolveFlashcardDeckByToken(user.id, parsed.data.course);
  if (!deck) {
    return NextResponse.json({ error: "Baralho não encontrado." }, { status: 404 });
  }

  try {
    const { cardId, rating } = parsed.data;
    const result = await reviewFlashcard(user.id, deck.course.slug, cardId, rating);
    return NextResponse.json(result);
  } catch (error) {
    if (error instanceof FlashcardError) {
      return NextResponse.json({ error: error.message }, { status: error.status });
    }
    console.error("[api/flashcards/review]", error);
    return NextResponse.json({ error: "Erro interno ao salvar." }, { status: 500 });
  }
}
