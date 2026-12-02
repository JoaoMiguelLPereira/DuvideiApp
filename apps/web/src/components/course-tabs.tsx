import Link from "next/link";

import { cn } from "@/lib/utils";

/** Abas de um curso: as aulas e as provas anteriores. */
export function CourseTabs({
  courseHashedSlug,
  active,
  examCount,
}: {
  courseHashedSlug: string;
  active: "aulas" | "provas";
  examCount: number;
}) {
  const tabs = [
    {
      key: "aulas",
      label: "Aulas",
      href: `/aulas/${courseHashedSlug}`,
    },
    {
      key: "provas",
      label: `Provas anteriores (${examCount})`,
      href: `/aulas/${courseHashedSlug}/provas`,
    },
  ] as const;

  return (
    <nav
      aria-label="Partes do curso"
      className="flex gap-1 border-b border-ink-200"
    >
      {tabs.map((tab) => (
        <Link
          key={tab.key}
          href={tab.href}
          aria-current={tab.key === active ? "page" : undefined}
          className={cn(
            "-mb-px border-b-2 px-3 py-2 text-sm font-medium transition-colors",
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
