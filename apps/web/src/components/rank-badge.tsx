import { rankFor } from "@/lib/ranks";
import { cn } from "@/lib/utils";

/** Selo do cargo decorativo que a pessoa tem pelos pontos das perguntas. */
export function RankBadge({
  points,
  showPoints = false,
  className,
}: {
  points: number;
  showPoints?: boolean;
  className?: string;
}) {
  const rank = rankFor(points);
  return (
    <span
      title={`${rank.name} · ${points} ${points === 1 ? "ponto" : "pontos"}`}
      className={cn(
        "inline-flex items-center gap-1 whitespace-nowrap rounded-full px-2 py-0.5 text-xs font-medium",
        rank.className,
        className,
      )}
    >
      <span aria-hidden>{rank.icon}</span>
      {rank.name}
      {showPoints ? <span className="opacity-70">· {points} pts</span> : null}
    </span>
  );
}
