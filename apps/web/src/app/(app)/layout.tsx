import Link from "next/link";
import { redirect } from "next/navigation";
import { Suspense, type ReactNode } from "react";

import { logoutAction } from "@/app/actions/auth";
import { ActiveTimer } from "@/components/active-timer";
import { Avatar } from "@/components/avatar";
import { Logo } from "@/components/logo";
import { NotificationBell } from "@/components/notification-bell";
import { ThemeToggle } from "@/components/theme-toggle";
import { buttonClass } from "@/components/ui/button";
import { APP_NAME } from "@/lib/brand";
import { HOME_PATH } from "@/lib/routes";
import { getCurrentUser, isModerator } from "@/lib/session";
import { getAvatarUrl } from "@/server/avatars";

async function HeaderAvatar({
  userId,
  name,
}: {
  userId: string;
  name: string;
}) {
  return (
    <Avatar
      src={await getAvatarUrl(userId)}
      name={name}
      className="size-9 rounded-xl text-sm"
    />
  );
}

export default async function AppLayout({
  children,
}: Readonly<{ children: ReactNode }>) {
  const user = await getCurrentUser();
  if (!user) redirect("/entrar");

  const firstName = user.name.split(" ")[0] || user.name;

  const navItems = [
    { href: "/feed", label: "Feed" },
    { href: "/painel", label: "Painel" },
    { href: "/materias", label: "Matérias" },
    { href: "/aulas", label: "Aulas" },
    { href: "/pessoas", label: "Pessoas" },
    { href: "/biblioteca", label: "Biblioteca" },
    { href: "/biblioteca/salvos", label: "Salvos" },
    { href: "/enviar", label: "Enviar PDF" },
    ...(isModerator(user)
      ? [{ href: "/moderacao", label: "Moderação" }]
      : []),
  ];

  return (
    <div className="flex min-h-dvh flex-col bg-ink-50">
      <header className="sticky top-0 z-20 border-b border-ink-200/70 bg-surface/90 backdrop-blur">
        <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between gap-3 px-4 sm:px-6">
          <div className="flex min-w-0 items-center gap-3 sm:gap-6">
            <Link
              href={HOME_PATH}
              aria-label={APP_NAME}
              className="flex shrink-0 items-center gap-2"
            >
              <Logo wordmarkClassName="max-sm:hidden" />
            </Link>

            <nav className="flex min-w-0 items-center gap-1 overflow-x-auto [scrollbar-width:none]">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="shrink-0 whitespace-nowrap rounded-lg px-2 py-2 text-sm xl:px-3 font-medium text-ink-600 transition-colors hover:bg-ink-100 hover:text-ink-900"
                >
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>

          <div className="flex shrink-0 items-center gap-1 sm:gap-2">
            <div className="hidden text-right xl:block">
              <p className="text-sm font-medium leading-tight text-ink-900">
                {firstName}
              </p>
              <p className="text-xs leading-tight text-ink-400">
                @{user.handle}
              </p>
            </div>
            <ThemeToggle />
            <NotificationBell />
            <Link href="/perfil" aria-label="Meu perfil" className="shrink-0">
              <Suspense
                fallback={
                  <div className="size-9 rounded-xl bg-ink-100" aria-hidden />
                }
              >
                <HeaderAvatar userId={user.id} name={user.name} />
              </Suspense>
            </Link>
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

      <ActiveTimer userId={user.id} />

      <footer className="border-t border-ink-100 bg-surface py-5">
        <p className="mx-auto w-full max-w-6xl px-4 text-xs text-ink-400 sm:px-6">
          {APP_NAME} · cronômetro, biblioteca e dúvidas no mesmo lugar.
        </p>
      </footer>
    </div>
  );
}
