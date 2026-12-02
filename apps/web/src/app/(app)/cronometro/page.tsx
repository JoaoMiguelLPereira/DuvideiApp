import type { Metadata } from "next";
import { redirect } from "next/navigation";

import { getCurrentUser } from "@/lib/session";
import { listSubjectsForSelect } from "@/server/documents";
import { getStudyOverview } from "@/server/study";

import { toActiveSession } from "./active-session";
import { CronometroClient } from "./cronometro-client";

export const metadata: Metadata = { title: "Cronômetro" };

export default async function CronometroPage() {
  const user = await getCurrentUser();
  if (!user) redirect("/entrar");

  const [overview, subjects] = await Promise.all([
    getStudyOverview(user.id),
    listSubjectsForSelect(user.id),
  ]);

  return (
    <CronometroClient
      active={toActiveSession(overview.active)}
      subjects={subjects}
    />
  );
}
