import Link from "next/link";

import { cn } from "@/lib/utils";

/** Abas de uma seção (ex.: Matérias | Cronograma). */
export function SectionTabs({
  items,
  current,
  label,
}: {
  items: { href: string; label: string }[];
  current: string;
  label: string;
}) {
  return (
    <nav aria-label={label} className="flex gap-1 rounded-xl bg-ink-100/70 p-1">
      {items.map((item) => {
        const active = item.href === current;
        return (
          <Link
            key={item.href}
            href={item.href}
            aria-current={active ? "page" : undefined}
            className={cn(
              "flex-1 rounded-lg px-3 py-2 text-center text-sm font-medium transition-colors",
              active ? "bg-surface text-ink-900 shadow-sm" : "text-ink-500 hover:text-ink-900",
            )}
          >
            {item.label}
          </Link>
        );
      })}
    </nav>
  );
}

export const STUDY_TABS = [
  { href: "/painel#grade", label: "Grade de horários" },
  { href: "/cronograma", label: "Cronograma de estudos" },
];
