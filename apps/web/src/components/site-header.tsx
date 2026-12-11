import Link from "next/link";

import { ActiveTimer } from "@/components/active-timer";
import { AuthSync } from "@/components/auth-sync";
import { Logo } from "@/components/logo";
import { MessagesLink } from "@/components/messages-link";
import { NotificationBell } from "@/components/notification-bell";
import { ThemeToggle } from "@/components/theme-toggle";
import { buttonClass } from "@/components/ui/button";
import { APP_NAME } from "@/lib/brand";
import { getCurrentUser } from "@/lib/session";

export async function SiteHeader() {
  const user = await getCurrentUser();

  return (
    <>
      <header className="sticky top-0 z-20 border-b border-ink-100 bg-surface/85 backdrop-blur">
        <div className="mx-auto flex h-14 w-full max-w-6xl items-center justify-between gap-2 px-4 sm:h-16 sm:gap-4 sm:px-6">
          <Link
            href="/"
            aria-label={APP_NAME}
            className="flex shrink-0 items-center gap-2"
          >
            {/* o nome aparece sempre: a revisão do OAuth do Google compara o
                nome da página com o da tela de consentimento */}
            <Logo />
          </Link>

          <nav className="flex items-center gap-1 sm:gap-2">
            <ThemeToggle />
            {user ? (
              <>
                <MessagesLink />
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
      {/* fora do header: o blur dele prenderia o que é fixed */}
      {user ? <ActiveTimer userId={user.id} /> : null}
      <AuthSync userId={user?.id ?? null} />
    </>
  );
}
