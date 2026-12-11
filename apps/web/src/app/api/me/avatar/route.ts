import { NextResponse } from "next/server";

import { MAX_AVATAR_BYTES } from "@respondeaki/core";

import { rateLimit } from "@/lib/rate-limit";
import { requireVerifiedUser } from "@/lib/session";
import { removeAvatar, setAvatar } from "@/server/avatars";
import { ProfileError } from "@/server/users";

/** Recebe a imagem crua no corpo (já recortada e reduzida pelo browser). */
export async function PUT(request: Request) {
  const auth = await requireVerifiedUser();
  if (!auth.ok) {
    return NextResponse.json(
      {
        error:
          auth.reason === "unauthenticated"
            ? "Não autenticado."
            : "Confirme seu e-mail antes.",
      },
      { status: auth.reason === "unauthenticated" ? 401 : 403 },
    );
  }
  const user = auth.user;

  const limiter = rateLimit(`avatar:${user.id}`, {
    limit: 10,
    windowMs: 10 * 60_000,
  });
  if (!limiter.allowed) {
    return NextResponse.json(
      { error: `Calma! Tente de novo em ${limiter.retryAfterSeconds}s.` },
      { status: 429, headers: { "Retry-After": String(limiter.retryAfterSeconds) } },
    );
  }

  // recusa antes de ler o corpo inteiro na memória
  if (Number(request.headers.get("content-length") ?? 0) > MAX_AVATAR_BYTES) {
    return NextResponse.json(
      { error: "A foto é grande demais." },
      { status: 413 },
    );
  }

  try {
    await setAvatar(user.id, Buffer.from(await request.arrayBuffer()));
    return NextResponse.json({ ok: true });
  } catch (error) {
    if (error instanceof ProfileError) {
      return NextResponse.json(
        { error: error.message },
        { status: error.status },
      );
    }

    console.error("[api/me/avatar]", error);
    return NextResponse.json(
      { error: "Erro interno ao salvar a foto." },
      { status: 500 },
    );
  }
}

export async function DELETE() {
  const auth = await requireVerifiedUser();
  if (!auth.ok) {
    return NextResponse.json(
      {
        error:
          auth.reason === "unauthenticated"
            ? "Não autenticado."
            : "Confirme seu e-mail antes.",
      },
      { status: auth.reason === "unauthenticated" ? 401 : 403 },
    );
  }
  const user = auth.user;

  try {
    await removeAvatar(user.id);
    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("[api/me/avatar]", error);
    return NextResponse.json(
      { error: "Erro interno ao remover a foto." },
      { status: 500 },
    );
  }
}
