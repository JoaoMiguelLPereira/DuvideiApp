import { NextResponse } from "next/server";

import { rateLimit } from "@/lib/rate-limit";
import { requireVerifiedUser } from "@/lib/session";
import { exportAccountData } from "@/server/account-data";

/** Baixa os dados da conta em JSON (LGPD, art. 18, II e V). */
export async function GET() {
  const auth = await requireVerifiedUser();
  if (!auth.ok) {
    return NextResponse.json({ error: "Não autenticado." }, { status: 401 });
  }

  // a exportação lê o banco inteiro da pessoa: poucas por hora bastam
  const limit = rateLimit(`account-export:${auth.user.id}`, { limit: 5, windowMs: 60 * 60_000 });
  if (!limit.allowed) {
    return NextResponse.json(
      { error: `Calma! Tente de novo em ${limit.retryAfterSeconds}s.` },
      { status: 429, headers: { "Retry-After": String(limit.retryAfterSeconds) } },
    );
  }

  try {
    const data = await exportAccountData(auth.user.id);
    const day = new Date().toISOString().slice(0, 10);
    return new NextResponse(JSON.stringify(data, null, 2), {
      headers: {
        "Content-Type": "application/json; charset=utf-8",
        "Content-Disposition": `attachment; filename="fokar-${auth.user.handle}-${day}.json"`,
        "Cache-Control": "no-store",
      },
    });
  } catch (error) {
    console.error("[api/me/export]", error);
    return NextResponse.json({ error: "Erro interno. Tente de novo." }, { status: 500 });
  }
}
