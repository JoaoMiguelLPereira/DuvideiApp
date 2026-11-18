import { NextResponse } from "next/server";

import { prisma } from "@respondeaki/db";

import { getCurrentUser } from "@/lib/session";
import { getStudyOverview } from "@/server/study";

/** Estatísticas do usuário — base do perfil público compartilhável. */
export async function GET() {
  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json({ error: "Não autenticado." }, { status: 401 });
  }

  const profile = await prisma.user.findUnique({
    where: { id: user.id },
    select: { timezone: true, handle: true, name: true },
  });

  const overview = await getStudyOverview(
    user.id,
    profile?.timezone ?? "America/Sao_Paulo",
  );

  return NextResponse.json({
    user: { handle: profile?.handle, name: profile?.name },
    summary: overview.summary,
    active: overview.active,
  });
}
