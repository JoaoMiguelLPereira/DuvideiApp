import { NextResponse } from "next/server";
import { z } from "zod";

import { deleteUserAsAdmin, setUserRole } from "@/server/admin";
import { adminErrorResponse, requireAdmin } from "@/server/admin-route";

type Params = { params: Promise<{ id: string }> };

const roleSchema = z.object({ role: z.enum(["USER", "MODERATOR", "ADMIN"]) });

/** Muda o papel da conta (usuário, moderador ou admin). */
export async function PATCH(request: Request, { params }: Params) {
  const guard = await requireAdmin();
  if (!guard.ok) return guard.response;

  const parsed = roleSchema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) {
    return NextResponse.json({ error: "Papel inválido." }, { status: 422 });
  }

  const { id } = await params;
  try {
    const user = await setUserRole(guard.user.id, id, parsed.data.role);
    return NextResponse.json(user);
  } catch (error) {
    return adminErrorResponse("api/admin/users/:id", error);
  }
}

/** Apaga a conta e os materiais enviados por ela. */
export async function DELETE(_request: Request, { params }: Params) {
  const guard = await requireAdmin();
  if (!guard.ok) return guard.response;

  const { id } = await params;
  try {
    await deleteUserAsAdmin(guard.user.id, id);
    return NextResponse.json({ ok: true });
  } catch (error) {
    return adminErrorResponse("api/admin/users/:id", error);
  }
}
