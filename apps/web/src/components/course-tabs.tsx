import Link from "next/link";

import { cn } from "@/lib/utils";

/**
 * Abas de um curso: as aulas, as provas anteriores, a véspera de prova e as
 * listas. Provas e listas só aparecem quando o curso tem alguma.
 */
export function CourseTabs({
  basePath,
  active,
  examCount,
  listCount,
}: {
  basePath: string;
  active: "aulas" | "provas" | "listas" | "vespera";
  examCount: number;
  listCount: number;
}) {
  const tabs = [
    { key: "aulas", label: "Aulas", href: basePath, show: true },
    {
      key: "provas",
      label: `Provas anteriores (${examCount})`,
      href: `${basePath}/provas`,
      show: examCount > 0,
    },
    {
      key: "vespera",
      label: "Véspera de prova",
      href: `${basePath}/vespera`,
      show: true,
    },
    {
      key: "listas",
      label: `Listas (${listCount})`,
      href: `${basePath}/listas`,
      show: listCount > 0,
    },
  ].filter((tab) => tab.show);

  return (
    <nav
      aria-label="Partes do curso"
      className="flex gap-1 overflow-x-auto border-b border-ink-200 [scrollbar-width:none]"
    >
      {tabs.map((tab) => (
        <Link
          key={tab.key}
          href={tab.href}
          prefetch={false}
          aria-current={tab.key === active ? "page" : undefined}
          className={cn(
            "-mb-px shrink-0 border-b-2 px-3 py-2 text-sm font-medium transition-colors",
            tab.key === active
              ? "border-brand-600 text-link-700"
              : "border-transparent text-ink-500 hover:text-ink-900",
          )}
        >
          {tab.label}
        </Link>
      ))}
    </nav>
  );
}
