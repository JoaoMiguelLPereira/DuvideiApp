import { NextResponse } from "next/server";

import { MAX_AVATAR_BYTES } from "@respondeaki/core";

import { getCurrentUser } from "@/lib/session";
import { removeAvatar, setAvatar } from "@/server/avatars";
import { ProfileError } from "@/server/users";

/** Recebe a imagem crua no corpo (já recortada e reduzida pelo browser). */
export async function PUT(request: Request) {
  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json({ error: "Não autenticado." }, { status: 401 });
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
  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json({ error: "Não autenticado." }, { status: 401 });
  }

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
