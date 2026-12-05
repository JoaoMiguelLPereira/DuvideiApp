import { NextResponse } from "next/server";
import { z } from "zod";

import { setUserPremium } from "@/server/admin";
import { adminErrorResponse, requireAdmin } from "@/server/admin-route";

type Params = { params: Promise<{ id: string }> };

/** meses a somar ao premium; 0 tira o premium */
const bodySchema = z.object({ months: z.number().int().min(0).max(24) });

/** Ativa, estende ou tira o premium da conta. */
export async function PUT(request: Request, { params }: Params) {
  const guard = await requireAdmin();
  if (!guard.ok) return guard.response;

  const parsed = bodySchema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) {
    return NextResponse.json({ error: "Duração inválida." }, { status: 422 });
  }

  const { id } = await params;
  try {
    const user = await setUserPremium(id, parsed.data.months);
    return NextResponse.json(user);
  } catch (error) {
    return adminErrorResponse("api/admin/users/:id/premium", error);
  }
}
