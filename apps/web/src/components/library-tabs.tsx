import Link from "next/link";

import { cn } from "@/lib/utils";

const TABS = [
  { key: "materiais", href: "/biblioteca", label: "Materiais" },
  { key: "estante", href: "/biblioteca/estante", label: "Estante" },
  { key: "salvos", href: "/biblioteca/salvos", label: "Salvos" },
  { key: "enviar", href: "/enviar", label: "Enviar PDF" },
  { key: "prova", href: "/enviar-prova", label: "Mandar prova anterior" },
] as const;

export type LibraryTab = (typeof TABS)[number]["key"];

/** Abas da Biblioteca: o menu do topo tem uma entrada só para todas. */
export function LibraryTabs({ active }: { active: LibraryTab }) {
  return (
    <nav
      aria-label="Biblioteca"
      className="flex gap-1 overflow-x-auto border-b border-ink-200 [scrollbar-width:none]"
    >
      {TABS.map((tab) => {
        const current = tab.key === active;
        return (
          <Link
            key={tab.key}
            href={tab.href}
            prefetch={false}
            aria-current={current ? "page" : undefined}
            className={cn(
              "-mb-px shrink-0 border-b-2 px-3 py-2 text-sm font-medium transition-colors",
              current
                ? "border-brand-600 text-link-700"
                : "border-transparent text-ink-500 hover:border-ink-300 hover:text-ink-800",
            )}
          >
            {tab.label}
          </Link>
        );
      })}
    </nav>
  );
}
