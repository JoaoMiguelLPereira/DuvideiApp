import type { HeatmapCell } from "@respondeaki/core";

import { cn } from "@/lib/utils";

export function heatmapIntensity(seconds: number): string {
  if (seconds <= 0) return "bg-ink-100";
  if (seconds < 30 * 60) return "bg-brand-200";
  if (seconds < 90 * 60) return "bg-brand-400";
  if (seconds < 3 * 3600) return "bg-brand-600";
  return "bg-brand-800";
}

export function Heatmap({
  weeks,
  className,
}: {
  weeks: HeatmapCell[][];
  className?: string;
}) {
  return (
    <div className={cn("overflow-x-auto pb-1", className)}>
      <div className="inline-flex gap-[3px]">
        {weeks.map((week, weekIndex) => (
          <div key={weekIndex} className="flex flex-col gap-[3px]">
            {week.map((cell, dayIndex) =>
              cell ? (
                <div
                  key={cell.date}
                  title={`${cell.date}: ${Math.round(cell.seconds / 60)}min`}
                  className={cn(
                    "size-3 rounded-[3px]",
                    heatmapIntensity(cell.seconds),
                  )}
                />
              ) : (
                <div key={`empty-${dayIndex}`} className="size-3" />
              ),
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
