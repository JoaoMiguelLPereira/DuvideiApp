import { formatDuration } from "@respondeaki/core";

import type { WeekProgress } from "@/server/study-blocks";

export function WeekProgressList({ progress }: { progress: WeekProgress }) {
  if (progress.length === 0) {
    return <p className="text-sm text-ink-500">Nada planejado nem estudado esta semana ainda.</p>;
  }

  return (
    <ul className="space-y-4">
      {progress.map((row) => {
        const ratio = row.plannedMinutes > 0 ? Math.min(1, row.studiedMinutes / row.plannedMinutes) : 1;
        const done = row.plannedMinutes > 0 && row.studiedMinutes >= row.plannedMinutes;
        return (
          <li key={row.subjectId ?? "livre"}>
            <div className="flex items-baseline justify-between gap-3 text-sm">
              <span className="min-w-0 truncate font-medium text-ink-800">{row.subjectName}</span>
              <span className="shrink-0 tabular-nums text-ink-500">
                {row.studiedMinutes > 0 ? formatDuration(row.studiedMinutes * 60) : "0min"}
                {row.plannedMinutes > 0 ? ` de ${formatDuration(row.plannedMinutes * 60)}` : " (fora do plano)"}
                {done ? " ✓" : ""}
              </span>
            </div>
            <div
              className="mt-1.5 h-2 overflow-hidden rounded-full bg-ink-100"
              role="progressbar"
              aria-label={`${row.subjectName}: estudado em relação ao planejado`}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={Math.round(ratio * 100)}
            >
              <div
                className={done ? "h-full rounded-full bg-emerald-500" : "h-full rounded-full bg-brand-600"}
                style={{ width: `${Math.round(ratio * 100)}%` }}
              />
            </div>
          </li>
        );
      })}
    </ul>
  );
}
