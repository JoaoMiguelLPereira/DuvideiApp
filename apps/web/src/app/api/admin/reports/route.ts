import { NextResponse } from "next/server";

import { getCurrentUser, isModerator } from "@/lib/session";
import { listOpenReports } from "@/server/documents";

export async function GET() {
  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json({ error: "Não autenticado." }, { status: 401 });
  }
  if (!isModerator(user)) {
    return NextResponse.json({ error: "Sem permissão." }, { status: 403 });
  }

  const reports = await listOpenReports();
  return NextResponse.json({ reports });
}
