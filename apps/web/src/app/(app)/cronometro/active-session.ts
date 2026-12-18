import type { ActiveSession } from "@/components/use-study-session";
import type { getStudyOverview } from "@/server/study";

type Overview = Awaited<ReturnType<typeof getStudyOverview>>;

/** Sessão ativa do banco no formato que o cronômetro do cliente usa. */
export function toActiveSession(active: Overview["active"]): ActiveSession | null {
  if (!active) return null;
  return {
    id: active.id,
    status: active.status === "PAUSED" ? "PAUSED" : "RUNNING",
    mode: active.mode,
    startedAt: active.startedAt.toISOString(),
    pausedSeconds: active.pausedSeconds,
    pausedAt: active.pausedAt?.toISOString() ?? null,
    subjectId: active.subjectId,
    note: active.note,
  };
}
