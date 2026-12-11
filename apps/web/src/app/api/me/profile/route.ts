import { NextResponse } from "next/server";
import { z } from "zod";

import { updateProfileSchema } from "@respondeaki/core";

import { requireVerifiedUser } from "@/lib/session";
import { ProfileError, updateProfile } from "@/server/users";

export async function PATCH(request: Request) {
  const auth = await requireVerifiedUser();
  if (!auth.ok) {
    return NextResponse.json(
      {
        error:
          auth.reason === "unauthenticated"
            ? "Não autenticado."
            : "Confirme seu e-mail antes.",
      },
      { status: auth.reason === "unauthenticated" ? 401 : 403 },
    );
  }
  const user = auth.user;

  const body = await request.json().catch(() => null);
  const parsed = updateProfileSchema.safeParse(body ?? {});

  if (!parsed.success) {
    return NextResponse.json(
      {
        error: "Dados inválidos.",
        details: z.flattenError(parsed.error).fieldErrors,
      },
      { status: 422 },
    );
  }

  try {
    const profile = await updateProfile(user.id, parsed.data);
    return NextResponse.json(profile);
  } catch (error) {
    if (error instanceof ProfileError) {
      return NextResponse.json(
        { error: error.message },
        { status: error.status },
      );
    }

    console.error("[api/me/profile]", error);
    return NextResponse.json(
      { error: "Erro interno ao atualizar o perfil." },
      { status: 500 },
    );
  }
}
