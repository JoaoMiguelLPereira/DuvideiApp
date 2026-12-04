import { NextResponse } from "next/server";

import { revokeUserSessions } from "@/server/admin";
import { adminErrorResponse, requireAdmin } from "@/server/admin-route";

type Params = { params: Promise<{ id: string }> };

/** Derruba todas as sessões abertas da conta. */
export async function DELETE(_request: Request, { params }: Params) {
  const guard = await requireAdmin();
  if (!guard.ok) return guard.response;

  const { id } = await params;
  try {
    await revokeUserSessions(id);
    return NextResponse.json({ ok: true });
  } catch (error) {
    return adminErrorResponse("api/admin/users/:id/sessions", error);
  }
}
