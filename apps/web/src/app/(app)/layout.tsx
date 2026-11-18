import Link from "next/link";
import { redirect } from "next/navigation";
import type { ReactNode } from "react";

import { logoutAction } from "@/app/actions/auth";
import { buttonClass } from "@/components/ui/button";
import { getCurrentUser, isModerator } from "@/lib/session";

export default async function AppLayout({
  children,
}: Readonly<{ children: ReactNode }>) {
  const user = await getCurrentUser();
  if (!user) redirect("/entrar");

  const firstName = user.name.split(" ")[0] || user.name;

  const navItems = [
    { href: "/painel", label: "Painel" },
    { href: "/biblioteca", label: "Biblioteca" },
    { href: "/biblioteca/salvos", label: "Salvos" },
    { href: "/enviar", label: "Enviar PDF" },
    { href: "/perfil", label: "Perfil" },
    ...(isModerator(user)
      ? [{ href: "/moderacao", label: "Moderação" }]
      : []),
  ];

  return (
    <div className="flex min-h-dvh flex-col bg-ink-50">
      <header className="sticky top-0 z-20 border-b border-ink-200/70 bg-white/90 backdrop-blur">
        <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between gap-3 px-4 sm:px-6">
          <div className="flex items-center gap-6">
            <Link href="/painel" className="flex items-center gap-2.5">
              <span className="grid size-9 place-items-center rounded-xl bg-brand-600 text-sm font-bold text-white">
                RA
              </span>
              <span className="hidden text-lg font-semibold tracking-tight text-ink-900 sm:block">
                RespondeAki
              </span>
            </Link>

            <nav className="flex items-center gap-1">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="rounded-lg px-3 py-2 text-sm font-medium text-ink-600 transition-colors hover:bg-ink-100 hover:text-ink-900"
                >
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>

          <div className="flex items-center gap-2">
            <div className="hidden text-right sm:block">
              <p className="text-sm font-medium leading-tight text-ink-900">
                {firstName}
              </p>
              <p className="text-xs leading-tight text-ink-400">
                @{user.handle}
              </p>
            </div>
            <form action={logoutAction}>
              <button type="submit" className={buttonClass("ghost", "sm")}>
                Sair
              </button>
            </form>
          </div>
        </div>
      </header>

      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-8 sm:px-6">
        {children}
      </main>

      <footer className="border-t border-ink-100 bg-white py-5">
        <p className="mx-auto w-full max-w-6xl px-4 text-xs text-ink-400 sm:px-6">
          RespondeAki · cronômetro, biblioteca e dúvidas no mesmo lugar.
        </p>
      </footer>
    </div>
  );
}
