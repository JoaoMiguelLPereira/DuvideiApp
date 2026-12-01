import { timingSafeEqual } from "node:crypto";

import { NextResponse } from "next/server";

import { closeAllStaleSessions } from "@/server/study";

/**
 * Endpoint para agendador externo (cron do host, Vercel Cron, GitHub Actions).
 * Fecha sessões de estudo esquecidas abertas há mais de 8h.
 *
 * Exemplo: curl -H "Authorization: Bearer $CRON_SECRET" \
 *   http://localhost:3000/api/cron/auto-close
 */
export async function GET(request: Request) {
  return handle(request);
}

export async function POST(request: Request) {
  return handle(request);
}

async function handle(request: Request) {
  const secret = process.env.CRON_SECRET;
  const header = request.headers.get("authorization") ?? "";
  const token = header.startsWith("Bearer ") ? header.slice(7) : "";

  if (!secret) {
    return NextResponse.json({ error: "Não autorizado." }, { status: 401 });
  }

  // comparação em tempo constante, como nos códigos de e-mail
  const a = Buffer.from(token);
  const b = Buffer.from(secret);
  if (a.length !== b.length || !timingSafeEqual(a, b)) {
    return NextResponse.json({ error: "Não autorizado." }, { status: 401 });
  }

  const closed = await closeAllStaleSessions();

  return NextResponse.json({ closed, at: new Date().toISOString() });
}
