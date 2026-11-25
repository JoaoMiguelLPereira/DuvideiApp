import { NextResponse } from "next/server";

import { getCurrentUser } from "@/lib/session";
import {
  countUnread,
  listNotifications,
  markRead,
} from "@/server/notifications";

const NO_STORE = { "Cache-Control": "no-store" };

/** `?contar=1` devolve só o número de não lidas. */
export async function GET(request: Request) {
  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json({ error: "Não autenticado." }, { status: 401 });
  }

  try {
    const onlyCount = new URL(request.url).searchParams.has("contar");
    return NextResponse.json(
      onlyCount
        ? { unread: await countUnread(user.id) }
        : { items: await listNotifications(user.id) },
      { headers: NO_STORE },
    );
  } catch (error) {
    console.error("[api/notifications]", error);
    return NextResponse.json(
      { error: "Erro interno nas notificações." },
      { status: 500 },
    );
  }
}

/** Marca como lidas as que chegaram até `until`. */
export async function POST(request: Request) {
  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json({ error: "Não autenticado." }, { status: 401 });
  }

  const body = (await request.json().catch(() => null)) as {
    until?: unknown;
  } | null;
  const until = new Date(typeof body?.until === "string" ? body.until : NaN);
  if (Number.isNaN(until.getTime())) {
    return NextResponse.json({ error: "Dados inválidos." }, { status: 422 });
  }

  try {
    await markRead(user.id, until);
    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("[api/notifications]", error);
    return NextResponse.json(
      { error: "Erro interno nas notificações." },
      { status: 500 },
    );
  }
}
