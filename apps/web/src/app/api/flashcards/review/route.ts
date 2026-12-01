import { NextResponse } from "next/server";
import { z } from "zod";

import { FLASHCARD_RATINGS } from "@respondeaki/core";

import { getCurrentUser } from "@/lib/session";
import { FlashcardError, reviewFlashcard } from "@/server/flashcards";

const bodySchema = z.object({
  course: z.string().min(1).max(80),
  cardId: z.string().regex(/^[0-9a-f]{16}$/),
  rating: z.enum(FLASHCARD_RATINGS),
});

export async function POST(request: Request) {
  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json({ error: "Não autenticado." }, { status: 401 });
  }

  const parsed = bodySchema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) {
    return NextResponse.json({ error: "Dados inválidos." }, { status: 422 });
  }

  try {
    const { course, cardId, rating } = parsed.data;
    const result = await reviewFlashcard(user.id, course, cardId, rating);
    return NextResponse.json(result);
  } catch (error) {
    if (error instanceof FlashcardError) {
      return NextResponse.json({ error: error.message }, { status: error.status });
    }
    console.error("[api/flashcards/review]", error);
    return NextResponse.json({ error: "Erro interno ao salvar." }, { status: 500 });
  }
}
