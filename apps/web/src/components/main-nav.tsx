"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, type ReactNode } from "react";

import { hapticSelection } from "@/lib/haptics";
import { cn } from "@/lib/utils";

export type NavItem = {
  href: string;
  label: string;
  /** Outras páginas que contam como esta aba. */
  also?: string[];
  /** Na barra do topo, mostra só o ícone (o nome fica para leitores de tela). */
  iconOnly?: boolean;
  /** Na barra de baixo (celular), destaca como ação principal no centro. */
  featured?: boolean;
  /** Vira um grupo: abre um menu com estas abas em vez de navegar. */
  children?: NavItem[];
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
  "/perfil": (
    <>
      <circle cx="12" cy="8.5" r="3.5" />
      <path d="M5 19.5c.9-3.4 3.7-5.5 7-5.5s6.1 2.1 7 5.5" />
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
  "/cronometro": (
    <>
      <circle cx="12" cy="13" r="7.5" />
      <path d="M12 9.5V13l2.5 2M10 2.5h4" />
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
  "/estudar": (
    <>
      <path d="M4 20h4L19 9l-4-4L4 16z" />
      <path d="m13.5 6.5 4 4" />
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
  const isActive = (item: NavItem): boolean =>
    item.children
      ? item.children.some(isActive)
      : [item.href, ...(item.also ?? [])].some((href) => isUnder(pathname, href));
  return isActive;
}

function NavIcon({ href, className }: { href: string; className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={cn("size-5", className)}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      {ICONS[href]}
    </svg>
  );
}

/** Abre/fecha um menu, fechando ao clicar fora, no Esc ou ao trocar de página. */
function useDisclosure() {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement & HTMLLIElement>(null);
  const pathname = usePathname();

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    if (!open) return;
    function handlePointerDown(event: PointerEvent) {
      if (ref.current && !ref.current.contains(event.target as Node)) setOpen(false);
    }
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false);
    }
    window.addEventListener("pointerdown", handlePointerDown);
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("pointerdown", handlePointerDown);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [open]);

  return { open, setOpen, ref };
}

/** Itens de um grupo, no menu que abre a partir da aba. */
function GroupMenu({
  items,
  isActive,
  onSelect,
  className,
}: {
  items: NavItem[];
  isActive: (item: NavItem) => boolean;
  onSelect: () => void;
  className?: string;
}) {
  return (
    <div
      role="menu"
      className={cn(
        "absolute z-40 w-52 rounded-2xl bg-surface p-1.5 shadow-xl ring-1 ring-ink-200/85",
        className,
      )}
    >
      {items.map((child) => {
        const active = isActive(child);
        return (
          <Link
            key={child.href}
            href={child.href}
            prefetch={false}
            role="menuitem"
            data-tour={`nav-${child.href}`}
            aria-current={active ? "page" : undefined}
            onClick={onSelect}
            className={cn(
              "flex items-center gap-3 rounded-xl px-2.5 py-2 text-sm transition-colors",
              active ? "bg-ink-900 font-semibold text-ink-50" : "text-ink-800 hover:bg-ink-100",
            )}
          >
            <NavIcon href={child.href} className="size-[1.125rem]" />
            {child.label}
          </Link>
        );
      })}
    </div>
  );
}

const topTabClass = (active: boolean) =>
  cn(
    "inline-flex shrink-0 items-center gap-1 whitespace-nowrap rounded-full px-3 py-1.5 text-sm font-medium transition-colors xl:px-3.5",
    active
      ? "bg-ink-900 font-semibold text-ink-50 shadow-xs"
      : "text-ink-600 hover:bg-ink-100 hover:text-ink-900",
  );

function TopGroup({ item, isActive }: { item: NavItem; isActive: (item: NavItem) => boolean }) {
  const { open, setOpen, ref } = useDisclosure();
  const active = isActive(item);
  return (
    <div ref={ref} className="relative shrink-0">
      <button
        type="button"
        aria-expanded={open}
        aria-haspopup="menu"
        data-tour={`nav-${item.href}`}
        onClick={() => {
          hapticSelection();
          setOpen((value) => !value);
        }}
        className={topTabClass(active)}
      >
        {item.label}
        <svg
          viewBox="0 0 16 16"
          className={cn("size-3.5 transition-transform duration-150", open && "rotate-180")}
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden
        >
          <path d="m4 6 4 4 4-4" />
        </svg>
      </button>
      {open && item.children ? (
        <GroupMenu
          items={item.children}
          isActive={isActive}
          onSelect={() => {
            hapticSelection();
            setOpen(false);
          }}
          className="left-0 mt-2"
        />
      ) : null}
    </div>
  );
}

/** Abas no topo, da tela média para cima, com a da página atual destacada. */
export function MainNav({ items }: { items: NavItem[] }) {
  const isActive = useIsActive();

  return (
    // sem overflow aqui: ele cortaria o menu do grupo "Estudar"
    <nav aria-label="Abas" className="flex min-w-0 items-center gap-1 max-md:hidden">
      {items.map((item) => {
        if (item.children) {
          return <TopGroup key={item.href} item={item} isActive={isActive} />;
        }
        const active = isActive(item);
        return (
          <Link
            key={item.href}
            href={item.href}
            prefetch={false}
            data-tour={`nav-${item.href}`}
            aria-current={active ? "page" : undefined}
            aria-label={item.iconOnly ? item.label : undefined}
            title={item.iconOnly ? item.label : undefined}
            className={cn(topTabClass(active), item.iconOnly && "px-2.5 xl:px-2.5")}
          >
            {item.iconOnly ? <NavIcon href={item.href} /> : item.label}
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
          {items.map((item) =>
            item.children ? (
              <BottomGroup key={item.href} item={item} isActive={isActive} />
            ) : (
              <li key={item.href} className="min-w-0 flex-1">
                <Link
                  href={item.href}
                  prefetch={false}
                  data-tour={`nav-${item.href}`}
                  aria-current={isActive(item) ? "page" : undefined}
                  title={item.label}
                  onClick={() => hapticSelection()}
                  className={bottomTabClass(isActive(item))}
                >
                  <BottomTabContent item={item} active={isActive(item)} />
                </Link>
              </li>
            ),
          )}
        </ul>
      </nav>
  );
}

const bottomTabClass = (active: boolean) =>
  cn(
    "flex h-full w-full items-center justify-center transition-[color,transform] active:scale-95",
    active ? "text-ink-900 font-semibold" : "text-ink-500 hover:text-ink-900",
  );

function BottomTabContent({ item, active }: { item: NavItem; active: boolean }) {
  if (item.featured) {
    return (
      <>
        <span
          className={cn(
            "fokar-primary grid size-13 -translate-y-2.5 place-items-center rounded-full bg-brand-600 text-white shadow-lg shadow-brand-600/30 transition-[transform,box-shadow,filter] hover:brightness-110",
            active
              ? "ring-2 ring-brand-500 ring-offset-2 ring-offset-surface"
              : "ring-4 ring-surface",
          )}
        >
          <NavIcon href={item.href} className="size-6" />
        </span>
        <span className="sr-only">{item.label}</span>
      </>
    );
  }

  return (
    <>
      <span
        className={cn(
          "grid h-9 w-12 place-items-center rounded-full transition-colors",
          active && "bg-ink-900 text-ink-50",
        )}
      >
        <NavIcon href={item.href} className="size-[1.375rem]" />
      </span>
      {/* no celular, só o ícone: o nome fica para leitores de tela e na dica */}
      <span className="sr-only">{item.label}</span>
    </>
  );
}

function BottomGroup({
  item,
  isActive,
}: {
  item: NavItem;
  isActive: (item: NavItem) => boolean;
}) {
  const { open, setOpen, ref } = useDisclosure();
  const active = isActive(item);
  return (
    <li ref={ref} className="relative min-w-0 flex-1">
      <button
        type="button"
        aria-expanded={open}
        aria-haspopup="menu"
        data-tour={`nav-${item.href}`}
        onClick={() => {
          hapticSelection();
          setOpen((value) => !value);
        }}
        title={item.label}
        className={bottomTabClass(active || open)}
      >
        <BottomTabContent item={item} active={active || open} />
      </button>
      {open && item.children ? (
        <GroupMenu
          items={item.children}
          isActive={isActive}
          onSelect={() => {
            hapticSelection();
            setOpen(false);
          }}
          className="right-0 bottom-full mb-2"
        />
      ) : null}
    </li>
  );
}
