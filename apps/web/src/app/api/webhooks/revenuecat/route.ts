import { timingSafeEqual } from "node:crypto";

import { NextResponse } from "next/server";
import { z } from "zod";

import { prisma } from "@respondeaki/db";
import { syncStoreSubscriptions } from "@/server/store-subscriptions";

export const dynamic = "force-dynamic";

const eventSchema = z.object({
  event: z.object({
    type: z.string(),
    app_user_id: z.string().optional(),
    original_app_user_id: z.string().optional(),
    aliases: z.array(z.string()).optional(),
    transferred_from: z.array(z.string()).optional(),
    transferred_to: z.array(z.string()).optional(),
  }),
});

function sameToken(received: string | null, expected: string): boolean {
  if (!received) return false;
  const a = Buffer.from(received);
  const b = Buffer.from(expected);
  return a.length === b.length && timingSafeEqual(a, b);
}

/**
 * Webhook do RevenueCat. O valor configurado no painel do RevenueCat é
 * enviado no cabeçalho `Authorization` e comparado com `REVENUECAT_WEBHOOK_AUTH`.
 * Responder 200 confirma o evento; erro 500 faz o RevenueCat tentar de novo.
 */
export async function POST(request: Request) {
  const expected = process.env.REVENUECAT_WEBHOOK_AUTH;
  if (!expected) {
    console.error("[webhooks/revenuecat] REVENUECAT_WEBHOOK_AUTH não configurado");
    return NextResponse.json({ error: "Webhook desligado." }, { status: 503 });
  }
  if (!sameToken(request.headers.get("authorization"), expected)) {
    return NextResponse.json({ error: "Token inválido." }, { status: 401 });
  }

  const parsed = eventSchema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ ok: true });

  const { event } = parsed.data;
  if (event.type === "TEST") return NextResponse.json({ ok: true });

  const rawIds =
    event.type === "TRANSFER"
      ? [...(event.transferred_from ?? []), ...(event.transferred_to ?? [])]
      : [
          event.app_user_id,
          event.original_app_user_id,
          ...(event.aliases ?? []),
        ];

  const candidateIds = [
    ...new Set(
      rawIds.filter(
        (id): id is string =>
          Boolean(id) && !id!.startsWith("$RCAnonymousID:"),
      ),
    ),
  ];

  if (candidateIds.length === 0) return NextResponse.json({ ok: true });

  try {
    const users = await prisma.user.findMany({
      where: { id: { in: candidateIds } },
      select: { id: true },
    });
    for (const user of users) {
      await syncStoreSubscriptions(user.id);
    }
    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("[webhooks/revenuecat]", error);
    return NextResponse.json({ error: "Erro interno." }, { status: 500 });
  }
}
