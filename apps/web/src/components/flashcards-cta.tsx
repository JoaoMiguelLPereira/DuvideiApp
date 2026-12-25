import Link from "next/link";
import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

/** Pilha de cartões, o ícone dos flashcards. */
function CardsIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
      className={className}
    >
      <rect x="7" y="3" width="13" height="16" rx="2.5" />
      <path d="M4 7.5v10A2.5 2.5 0 0 0 6.5 20H15" />
      <path d="M11 9h5M11 13h3" />
    </svg>
  );
}

/**
 * Chamada de destaque para os flashcards, que moram dentro das aulas:
 * na página do curso e no fim de cada aula. `icon` troca o ícone para usar o
 * mesmo destaque em outras chamadas (ex.: Cálculo 1 resolvido em /aulas).
 */
export function FlashcardsCta({
  href,
  title,
  text,
  due = 0,
  action = "Revisar agora",
  compact = false,
  icon,
  className,
}: {
  href: string;
  title: string;
  text: string;
  /** cartões para revisar hoje; mostra o selo quando passa de zero */
  due?: number;
  action?: string;
  compact?: boolean;
  icon?: ReactNode;
  className?: string;
}) {
  return (
    <Link
      href={href}
      prefetch={false}
      className={cn(
        "group relative flex items-center gap-4 overflow-hidden rounded-3xl bg-panel text-white ring-2 ring-accent-500/60 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2",
        compact ? "px-4 py-3.5" : "px-5 py-5 sm:px-6",
        className,
      )}
    >
      <span
        aria-hidden
        className="fokar-orb pointer-events-none absolute -right-12 -top-16 size-48 rounded-full opacity-70 blur-2xl transition-opacity group-hover:opacity-95"
      />
      <span
        className={cn(
          "relative z-10 grid shrink-0 place-items-center rounded-2xl bg-accent-500 text-white shadow-sm",
          compact ? "size-11" : "size-14",
        )}
      >
        {icon ?? <CardsIcon className={compact ? "size-6" : "size-7"} />}
      </span>
      <span className="relative z-10 min-w-0 flex-1">
        <span className="flex flex-wrap items-center gap-2">
          <span
            className={cn(
              "font-bold",
              compact ? "text-sm" : "text-base sm:text-lg",
            )}
          >
            {title}
          </span>
          {due > 0 ? (
            <span className="rounded-full bg-white/20 px-2.5 py-0.5 text-[11px] font-semibold">
              {due} para hoje
            </span>
          ) : null}
        </span>
        <span className="mt-0.5 block text-xs text-white/75 sm:text-sm">
          {text}
        </span>
      </span>
      <span
        className={cn(
          "relative z-10 hidden shrink-0 rounded-full bg-accent-500 px-4 py-2 text-sm font-semibold text-white shadow-sm transition group-hover:brightness-110 sm:inline-block",
        )}
      >
        {action} →
      </span>
      <span aria-hidden className="relative z-10 shrink-0 text-xl sm:hidden">
        →
      </span>
    </Link>
  );
}
