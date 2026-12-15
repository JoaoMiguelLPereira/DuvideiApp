import { NextResponse } from "next/server";
import { z } from "zod";

import { rateLimit } from "@/lib/rate-limit";
import { getCurrentUser, requireVerifiedUser } from "@/lib/session";
import { createDuel, DuelError, getDuelRecord } from "@/server/duels";
import { publishBlockMessage } from "@/server/publish-guard";

const createSchema = z.object({
  handle: z.string().trim().min(1).max(60),
  course: z.string().trim().min(1).max(80),
  seconds: z.number().int(),
});

function failure(error: unknown) {
  if (error instanceof DuelError) {
    return NextResponse.json({ error: error.message }, { status: error.status });
  }
  console.error("[api/duels]", error);
  return NextResponse.json({ error: "Erro interno no duelo." }, { status: 500 });
}

/** Placar dos duelos com uma pessoa: `?com=handle`. */
export async function GET(request: Request) {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "Não autenticado." }, { status: 401 });

  const handle = new URL(request.url).searchParams.get("com")?.trim().toLowerCase();
  if (!handle) return NextResponse.json({ error: "Informe a pessoa." }, { status: 422 });

  try {
    const record = await getDuelRecord(user.id, handle);
    return NextResponse.json({ record }, { headers: { "Cache-Control": "no-store" } });
  } catch (error) {
    return failure(error);
  }
}

/** Desafia alguém: o convite aparece no chat da dupla. */
export async function POST(request: Request) {
  const auth = await requireVerifiedUser();
  if (!auth.ok) {
    return NextResponse.json(
      {
        error:
          auth.reason === "unauthenticated"
            ? "Não autenticado."
            : "Confirme seu e-mail antes de desafiar alguém.",
      },
      { status: auth.reason === "unauthenticated" ? 401 : 403 },
    );
  }
  const user = auth.user;

  const blocked = await publishBlockMessage(user.id);
  if (blocked) return NextResponse.json({ error: blocked }, { status: 403 });

  const limit = rateLimit(`duels:${user.id}`, { limit: 10, windowMs: 10 * 60_000 });
  if (!limit.allowed) {
    return NextResponse.json(
      { error: "Muitos desafios seguidos. Espere um pouco." },
      { status: 429, headers: { "Retry-After": String(limit.retryAfterSeconds) } },
    );
  }

  const parsed = createSchema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) {
    return NextResponse.json({ error: "Dados inválidos." }, { status: 422 });
  }

  try {
    const message = await createDuel(
      user.id,
      parsed.data.handle.toLowerCase(),
      parsed.data.course,
      parsed.data.seconds,
    );
    return NextResponse.json({ message }, { status: 201 });
  } catch (error) {
    return failure(error);
  }
}
