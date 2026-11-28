/** O que alguém tem em comum com quem está vendo. Vale no browser e no servidor. */
export type Affinity = "turma" | "faculdade" | "curso";

export const AFFINITY_LABEL: Record<Affinity, string> = {
  turma: "Mesma faculdade e curso",
  faculdade: "Mesma faculdade",
  curso: "Mesmo curso",
};
