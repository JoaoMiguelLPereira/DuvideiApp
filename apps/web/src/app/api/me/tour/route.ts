import { NextResponse } from "next/server";

import { getCurrentUser } from "@/lib/session";
import { markTourCompleted } from "@/server/users";

/** Marca o tutorial como visto na conta, para não abrir sozinho de novo. */
export async function POST() {
  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json({ error: "Não autenticado." }, { status: 401 });
  }

  try {
    await markTourCompleted(user.id);
    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("[api/me/tour]", error);
    return NextResponse.json(
      { error: "Erro interno ao salvar o tutorial." },
      { status: 500 },
    );
  }
}
