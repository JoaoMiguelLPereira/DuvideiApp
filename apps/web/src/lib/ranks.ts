/**
 * Cargos decorativos das perguntas. Cada resposta escolhida como a melhor
 * rende `ACCEPTED_ANSWER_POINTS` para quem respondeu; o cargo sai do total.
 * Só enfeite: nenhum cargo libera permissão nenhuma.
 */
export const ACCEPTED_ANSWER_POINTS = 10;

export type Rank = {
  name: string;
  /** pontos mínimos para chegar ao cargo */
  min: number;
  icon: string;
  /** só cores que os temas escuros remapeiam (ink, brand, emerald, amber, red) */
  className: string;
};

export const RANKS: readonly Rank[] = [
  { name: "Calouro", min: 0, icon: "🌱", className: "bg-ink-100 text-ink-600" },
  { name: "Veterano", min: 20, icon: "📘", className: "bg-brand-50 text-link-700" },
  { name: "Monitor", min: 60, icon: "🧭", className: "bg-emerald-50 text-emerald-700" },
  { name: "Mestrando", min: 150, icon: "🎓", className: "bg-amber-50 text-amber-700" },
  { name: "Doutor", min: 300, icon: "🔬", className: "bg-red-50 text-danger-700" },
  {
    name: "Professor Titular",
    min: 600,
    icon: "🏛️",
    className: "bg-brand-50 text-link-700 ring-1 ring-inset ring-current/40",
  },
  {
    name: "Reitor",
    min: 1000,
    icon: "👑",
    className: "bg-amber-50 text-amber-700 font-semibold ring-1 ring-inset ring-current/50",
  },
];

export function rankFor(points: number): Rank {
  let current = RANKS[0];
  for (const rank of RANKS) if (points >= rank.min) current = rank;
  return current;
}

export function nextRank(points: number): Rank | null {
  return RANKS.find((rank) => rank.min > points) ?? null;
}
