import { timingSafeEqual } from "node:crypto";

import { NextResponse } from "next/server";
import { z } from "zod";

import { handleAsaasEvent, handleAsaasSubscriptionEvent } from "@/server/premium-payments";

export const dynamic = "force-dynamic";

const eventSchema = z.object({
  event: z.string(),
  payment: z.object({ id: z.string().min(1).max(100) }).optional(),
  subscription: z.object({ id: z.string().min(1).max(100) }).optional(),
});

function sameToken(received: string | null, expected: string): boolean {
  if (!received) return false;
  const a = Buffer.from(received);
  const b = Buffer.from(expected);
  return a.length === b.length && timingSafeEqual(a, b);
}

/**
 * Webhook do Asaas (Integrações → Webhooks). O Asaas manda o token
 * cadastrado lá no cabeçalho `asaas-access-token`; ele precisa ser igual a
 * ASAAS_WEBHOOK_TOKEN. Responder 200 confirma o evento; erro faz o Asaas
 * tentar de novo.
 */
export async function POST(request: Request) {
  const expected = process.env.ASAAS_WEBHOOK_TOKEN;
  if (!expected) {
    console.error("[webhooks/asaas] ASAAS_WEBHOOK_TOKEN não configurado");
    return NextResponse.json({ error: "Webhook desligado." }, { status: 503 });
  }
  if (!sameToken(request.headers.get("asaas-access-token"), expected)) {
    return NextResponse.json({ error: "Token inválido." }, { status: 401 });
  }

  const parsed = eventSchema.safeParse(await request.json().catch(() => null));
  // evento que não interessa: confirma para o Asaas não reenviar
  if (!parsed.success) return NextResponse.json({ ok: true });
  const { event, payment, subscription } = parsed.data;

  try {
    if (payment) await handleAsaasEvent(event, payment.id);
    else if (subscription) await handleAsaasSubscriptionEvent(event, subscription.id);
    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("[webhooks/asaas]", error);
    return NextResponse.json({ error: "Erro interno." }, { status: 500 });
  }
}
