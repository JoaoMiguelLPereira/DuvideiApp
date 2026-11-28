import { Badge } from "@/components/ui/badge";
import { AFFINITY_LABEL, type Affinity } from "@/lib/affinity";

/** "Mesma faculdade", "Mesmo curso"... em relação a quem está vendo. */
export function AffinityBadge({ affinity }: { affinity: Affinity | null }) {
  if (!affinity) return null;
  return (
    <Badge variant="success" className="shrink-0">
      {AFFINITY_LABEL[affinity]}
    </Badge>
  );
}
