"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

export type NavItem = {
  href: string;
  label: string;
  /** Nome curto para a barra de abas do celular, onde o espaço é pouco. */
  short?: string;
  /** Outras páginas que contam como esta aba. */
  also?: string[];
};

function isUnder(pathname: string, href: string): boolean {
  return pathname === href || pathname.startsWith(`${href}/`);
}

/** Traços dos ícones da barra de baixo, por aba. */
const ICONS: Record<string, ReactNode> = {
  "/feed": (
    <>
      <path d="M4 5h16M4 12h16M4 19h10" />
    </>
  ),
  "/painel": (
    <>
      <rect x="4" y="4" width="7" height="7" rx="1.5" />
      <rect x="13" y="4" width="7" height="4.5" rx="1.5" />
      <rect x="13" y="10.5" width="7" height="9.5" rx="1.5" />
      <rect x="4" y="13" width="7" height="7" rx="1.5" />
    </>
  ),
  "/materias": (
    <>
      <path d="M5 4.5h11a3 3 0 0 1 3 3v12H8a3 3 0 0 1-3-3z" />
      <path d="M5 16.5a3 3 0 0 1 3-3h11" />
    </>
  ),
  "/aulas": (
    <>
      <path d="m3 9 9-4.5L21 9l-9 4.5z" />
      <path d="M7 11v4.5c1.5 1.3 3 2 5 2s3.5-.7 5-2V11" />
    </>
  ),
  "/flashcards": (
    <>
      <rect x="3" y="7" width="14" height="13" rx="2" />
      <path d="M7 4h12a2 2 0 0 1 2 2v10" />
    </>
  ),
  "/biblioteca": (
    <>
      <path d="M5 4h4v16H5zM10 4h4v16h-4z" />
      <path d="m15.5 5.5 3.5-1 2.5 14.5-3.5 1z" />
    </>
  ),
  "/grupos": (
    <>
      <circle cx="9" cy="8.5" r="3" />
      <path d="M3.5 19c.6-3 2.8-4.8 5.5-4.8s4.9 1.8 5.5 4.8" />
      <circle cx="16.5" cy="9.5" r="2.4" />
      <path d="M15.5 14.4c2.6-.3 4.6 1.2 5 4.1" />
    </>
  ),
  "/cronometro": (
    <>
      <circle cx="12" cy="13" r="7.5" />
      <path d="M12 9.5V13l2.5 2M10 2.5h4" />
    </>
  ),
  "/moderacao": (
    <>
      <path d="M12 3 5 6v5.5c0 4.3 3 7.6 7 9.5 4-1.9 7-5.2 7-9.5V6z" />
      <path d="m9 12 2 2 4-4" />
    </>
  ),
};

function useIsActive() {
  const pathname = usePathname();
  return (item: NavItem) =>
    [item.href, ...(item.also ?? [])].some((href) => isUnder(pathname, href));
}

/** Abas no topo, da tela média para cima, com a da página atual destacada. */
export function MainNav({ items }: { items: NavItem[] }) {
  const isActive = useIsActive();

  return (
    <nav
        aria-label="Abas"
        className="flex min-w-0 items-center gap-1 overflow-x-auto [scrollbar-width:none] max-md:hidden"
      >
        {items.map((item) => {
          const active = isActive(item);
          return (
            <Link
              key={item.href}
              href={item.href}
              data-tour={`nav-${item.href}`}
              aria-current={active ? "page" : undefined}
              className={cn(
                "shrink-0 whitespace-nowrap rounded-full px-3 py-1.5 text-sm font-medium transition-colors xl:px-3.5",
                active
                  ? "bg-ink-900 font-semibold text-ink-50 shadow-xs"
                  : "text-ink-600 hover:bg-ink-100 hover:text-ink-900",
              )}
            >
              {item.label}
            </Link>
          );
        })}
    </nav>
  );
}

/**
 * No celular, as abas ficam numa barra fixa embaixo, como nos apps. Fica fora
 * do cabeçalho: o desfoque dele prenderia um `fixed` lá dentro.
 */
export function BottomNav({ items }: { items: NavItem[] }) {
  const isActive = useIsActive();

  return (
      <nav
        aria-label="Abas"
        className="fixed inset-x-0 bottom-0 z-30 border-t border-ink-200/80 bg-surface/95 pb-[env(safe-area-inset-bottom)] backdrop-blur md:hidden"
      >
        <ul className="flex h-15">
          {items.map((item) => {
            const active = isActive(item);
            return (
              <li key={item.href} className="min-w-0 flex-1">
                <Link
                  href={item.href}
                  data-tour={`nav-${item.href}`}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "flex h-full flex-col items-center justify-center gap-0.5 text-[10px] font-medium transition-[color,transform] active:scale-95 sm:text-[11px]",
                    active ? "text-ink-900 font-semibold" : "text-ink-500 hover:text-ink-900",
                  )}
                >
                  <span
                    className={cn(
                      "grid h-7 w-11 place-items-center rounded-full transition-colors",
                      active && "bg-ink-900 text-ink-50",
                    )}
                  >
                    <svg
                      viewBox="0 0 24 24"
                      className="size-5"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden
                    >
                      {ICONS[item.href]}
                    </svg>
                  </span>
                  <span className="max-w-full truncate px-0.5">{item.short ?? item.label}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
  );
}
