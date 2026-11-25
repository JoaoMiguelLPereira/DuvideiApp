import Link from "next/link";

import { NotificationBell } from "@/components/notification-bell";
import { buttonClass } from "@/components/ui/button";
import { getCurrentUser } from "@/lib/session";

export async function SiteHeader() {
  const user = await getCurrentUser();

  return (
    <header className="sticky top-0 z-20 border-b border-ink-100 bg-white/85 backdrop-blur">
      <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
        <Link href="/" className="flex items-center gap-2.5">
          <span className="grid size-9 place-items-center rounded-xl bg-brand-600 text-sm font-bold text-white">
            RA
          </span>
          <span className="text-lg font-semibold tracking-tight text-ink-900">
            RespondeAki
          </span>
        </Link>

        <nav className="flex items-center gap-1 sm:gap-2">
          {user ? (
            <>
              <NotificationBell />
              <Link
                href="/biblioteca"
                className={buttonClass("ghost", "sm", "max-sm:hidden")}
              >
                Biblioteca
              </Link>
              <Link href="/painel" className={buttonClass("primary", "sm")}>
                Meu painel
              </Link>
            </>
          ) : (
            <>
              <Link href="/entrar" className={buttonClass("ghost", "sm")}>
                Entrar
              </Link>
              <Link href="/cadastrar" className={buttonClass("primary", "sm")}>
                Criar conta
              </Link>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}
