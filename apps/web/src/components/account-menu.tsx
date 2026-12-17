"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, type ReactNode } from "react";

import { logoutAction } from "@/app/actions/auth";
import { clearOfflinePages } from "@/lib/offline-pages";
import { cn } from "@/lib/utils";

type MenuLink = { href: string; label: string };

/**
 * Menu da conta no avatar: perfil, áreas de moderação/admin (para quem pode) e
 * sair. Tira esses itens da barra principal, que já não cabia no cabeçalho.
 */
export function AccountMenu({
  name,
  handle,
  links,
  children,
}: {
  name: string;
  handle: string;
  links: MenuLink[];
  /** o avatar, renderizado no servidor */
  children: ReactNode;
}) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const pathname = usePathname();

  // trocar de página fecha o menu
  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    if (!open) return;

    function handlePointerDown(event: PointerEvent) {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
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

  const itemClass =
    "flex w-full items-center rounded-xl px-2.5 py-2 text-left text-sm text-ink-800 transition-colors hover:bg-ink-100";

  return (
    <div ref={containerRef} className="relative shrink-0">
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-expanded={open}
        aria-haspopup="menu"
        aria-label="Menu da conta"
        className="block rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500"
      >
        {children}
      </button>

      {open ? (
        <div
          role="menu"
          aria-label="Conta"
          className="absolute right-0 z-40 mt-2 w-56 max-w-[calc(100vw-2rem)] origin-top-right rounded-2xl bg-surface p-1.5 shadow-xl ring-1 ring-ink-200/85"
        >
          <div className="px-2.5 pt-1.5 pb-2">
            <p className="truncate text-sm font-medium text-ink-900">{name}</p>
            <p className="truncate text-xs text-ink-500">@{handle}</p>
          </div>
          <div className="space-y-0.5 border-t border-ink-100 pt-1.5">
            <Link href="/perfil" prefetch={false} role="menuitem" className={itemClass}>
              Meu perfil
            </Link>
            <Link href="/perfil/editar" prefetch={false} role="menuitem" className={itemClass}>
              Editar perfil
            </Link>
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                prefetch={false}
                role="menuitem"
                className={cn(itemClass, pathname.startsWith(link.href) && "font-medium")}
              >
                {link.label}
              </Link>
            ))}
          </div>
          <form
            action={logoutAction}
            // as aulas guardadas offline são desta conta
            onSubmit={() => void clearOfflinePages()}
            className="mt-1.5 border-t border-ink-100 pt-1.5"
          >
            <button type="submit" role="menuitem" className={itemClass}>
              Sair
            </button>
          </form>
        </div>
      ) : null}
    </div>
  );
}
