import { NextResponse } from "next/server";
import { z } from "zod";

import { getCurrentUser } from "@/lib/session";
import {
  answerDuel,
  cancelDuel,
  DuelError,
  getDuel,
  respondDuel,
} from "@/server/duels";

type Params = { params: Promise<{ id: string }> };

const actionSchema = z.discriminatedUnion("action", [
  z.object({ action: z.literal("accept") }),
  z.object({ action: z.literal("decline") }),
  z.object({ action: z.literal("cancel") }),
  z.object({
    action: z.literal("answer"),
    round: z.number().int().min(1),
    option: z.number().int().min(0),
  }),
]);

function failure(error: unknown) {
  if (error instanceof DuelError) {
    return NextResponse.json({ error: error.message }, { status: error.status });
  }
  console.error("[api/duels/:id]", error);
  return NextResponse.json({ error: "Erro interno no duelo." }, { status: 500 });
}

/** Estado do duelo para quem está jogando (a tela consulta a cada poucos segundos). */
export async function GET(_request: Request, { params }: Params) {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "Não autenticado." }, { status: 401 });
  const { id } = await params;
  try {
    const duel = await getDuel(user.id, id);
    return NextResponse.json({ duel }, { headers: { "Cache-Control": "no-store" } });
  } catch (error) {
    return failure(error);
  }
}

/** Aceitar, recusar, cancelar o convite ou responder a questão aberta. */
export async function POST(request: Request, { params }: Params) {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "Não autenticado." }, { status: 401 });
  const { id } = await params;

  const parsed = actionSchema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) {
    return NextResponse.json({ error: "Dados inválidos." }, { status: 422 });
  }

  try {
    const input = parsed.data;
    const duel =
      input.action === "answer"
        ? await answerDuel(user.id, id, input.round, input.option)
        : input.action === "cancel"
          ? await cancelDuel(user.id, id)
          : await respondDuel(user.id, id, input.action === "accept");
    return NextResponse.json({ duel });
  } catch (error) {
    return failure(error);
  }
}
