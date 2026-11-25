import { cn } from "@/lib/utils";

const SIZE = 320;
const STROKE = 18;
const RADIUS = (SIZE - STROKE) / 2;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

export function CircularTimer({
  progress,
  time,
  label,
  subtitle,
  tone = "brand",
  className,
}: {
  progress: number;
  time: string;
  label: string;
  subtitle?: string;
  tone?: "brand" | "break";
  className?: string;
}) {
  const clamped = Math.min(1, Math.max(0, progress));
  const offset = CIRCUMFERENCE * (1 - clamped);

  return (
    <div
      className={cn("relative grid place-items-center", className)}
      style={{ width: SIZE, height: SIZE }}
    >
      <svg
        width={SIZE}
        height={SIZE}
        viewBox={`0 0 ${SIZE} ${SIZE}`}
        className="-rotate-90"
      >
        <circle
          cx={SIZE / 2}
          cy={SIZE / 2}
          r={RADIUS}
          fill="none"
          className="stroke-ink-200"
          strokeWidth={STROKE}
        />
        <circle
          cx={SIZE / 2}
          cy={SIZE / 2}
          r={RADIUS}
          fill="none"
          className={tone === "break" ? "stroke-amber-600" : "stroke-brand-600"}
          strokeWidth={STROKE}
          strokeLinecap="round"
          strokeDasharray={CIRCUMFERENCE}
          strokeDashoffset={offset}
          style={{ transition: "stroke-dashoffset 0.9s linear" }}
        />
      </svg>

      <div className="absolute inset-0 flex flex-col items-center justify-center px-8 text-center">
        <span className="font-mono text-6xl font-semibold tabular-nums text-ink-900">
          {time}
        </span>
        <span className="mt-3 text-base font-medium text-ink-600">{label}</span>
        {subtitle ? (
          <span className="mt-1 text-sm text-ink-400">{subtitle}</span>
        ) : null}
      </div>
    </div>
  );
}
