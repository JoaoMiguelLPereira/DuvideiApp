import type { Metadata } from "next";
import { redirect } from "next/navigation";

import type { ActiveSession } from "@/components/use-study-session";
import { getCurrentUser } from "@/lib/session";
import { listSubjectsForSelect } from "@/server/documents";
import { getStudyOverview } from "@/server/study";

import { CronometroClient } from "./cronometro-client";

export const metadata: Metadata = { title: "Cronômetro" };

export default async function CronometroPage() {
  const user = await getCurrentUser();
  if (!user) redirect("/entrar");

  const [overview, subjects] = await Promise.all([
    getStudyOverview(user.id),
    listSubjectsForSelect(),
  ]);

  const active: ActiveSession | null = overview.active
    ? {
        id: overview.active.id,
        status:
          overview.active.status === "PAUSED" ? ("PAUSED" as const) : ("RUNNING" as const),
        mode: overview.active.mode,
        startedAt: overview.active.startedAt.toISOString(),
        pausedSeconds: overview.active.pausedSeconds,
        pausedAt: overview.active.pausedAt?.toISOString() ?? null,
        subjectId: overview.active.subjectId,
      }
    : null;

  const subjectOptions = subjects.map((subject) => ({
    id: subject.id,
    name: subject.name,
    course: subject.course.name,
  }));

  return (
    <div className="flex flex-col items-center py-4">
      <div className="mb-6 text-center">
        <h1 className="text-2xl font-semibold tracking-tight text-ink-900">
          Cronômetro de estudo
        </h1>
        <p className="mt-1 text-sm text-ink-500">
          O anel preenche conforme o tempo passa; a minutagem fica no centro.
        </p>
      </div>

      <CronometroClient active={active} subjects={subjectOptions} />
    </div>
  );
}
