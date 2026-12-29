import Link from "next/link";
import { redirect } from "next/navigation";
import { Suspense, type ReactNode } from "react";

import { AGENDA_WARNING_DAYS, dayKey } from "@respondeaki/core";

import { AccountMenu } from "@/components/account-menu";
import { OfflineOwner } from "@/components/offline-owner";
import { FocaCelebration } from "@/components/foca-celebration";
import { ActiveTimer } from "@/components/active-timer";
import { AppTour } from "@/components/app-tour";
import { AuthSync } from "@/components/auth-sync";
import { NativePushManager } from "@/components/native-push-manager";
import { Avatar } from "@/components/avatar";
import { Logo } from "@/components/logo";
import { BottomNav, MainNav, type NavItem } from "@/components/main-nav";
import { MessagesLink } from "@/components/messages-link";
import { NotificationBell } from "@/components/notification-bell";
import { SessionKeepalive } from "@/components/session-keepalive";
import { ThemeToggle } from "@/components/theme-toggle";
import { UpcomingAlert } from "@/components/upcoming-alert";
import { buttonClass } from "@/components/ui/button";
import { APP_NAME } from "@/lib/brand";
import { HOME_PATH } from "@/lib/routes";
import { getCurrentUser, isAdmin, isModerator } from "@/lib/session";
import { listUpcomingAgenda } from "@/server/agenda";
import { getAvatarUrl } from "@/server/avatars";
import { isEmailVerified } from "@/server/email-verification";
import { isPremium } from "@/server/premium";
import { formatSanctionUntil, getSanctionState } from "@/server/publish-guard";
import { getAccountState } from "@/server/account-state";
import { hasChosenHandle } from "@/server/users";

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
      className="size-10 rounded-xl text-sm sm:size-9"
    />
  );
}

export default async function AppLayout({
  children,
}: Readonly<{ children: ReactNode }>) {
  const user = await getCurrentUser();
  if (!user) redirect("/entrar");

  const today = dayKey(new Date());
  // busca o estado da conta e a agenda em paralelo: economiza 1 ida ao banco por página
  const [account, upcoming, emailVerified, handleChosen, sanction, premium] =
    await Promise.all([
      getAccountState(user.id),
      // aviso ao entrar: o que cai em menos de uma semana
      listUpcomingAgenda(user.id, today, AGENDA_WARNING_DAYS),
      isEmailVerified(user.id),
      hasChosenHandle(user.id),
      getSanctionState(user.id),
      isPremium(user.id),
    ]);

  // só entra no site quem confirmou o e-mail com o código
  if (!emailVerified) redirect("/verificar-email");
  // quem veio do Google escolhe o @ antes de entrar no site
  if (!handleChosen) redirect("/boas-vindas");
  // conta restrita pela moderação não usa o site até o prazo acabar
  if (sanction.restrictedUntil) redirect("/conta-restrita");

  const firstName = user.name.split(" ")[0] || user.name;
  const tourDone = Boolean(account?.tourCompletedAt);

  const estudarItem: NavItem = {
    href: "/estudar",
    label: "Estudar",
    children: [
      { href: "/aulas", label: "Aulas" },
      { href: "/flashcards", label: "Flashcards" },
      { href: "/biblioteca", label: "Biblioteca", also: ["/enviar"] },
    ],
  };

  const navItems: NavItem[] = [
    // a busca de pessoas sai da lupa do feed
    { href: "/feed", label: "Feed", also: ["/pessoas"] },
    // o cronograma mora dentro do painel
    { href: "/painel", label: "Painel", also: ["/cronograma"] },
    estudarItem,
    { href: "/grupos", label: "Grupos" },
    // o próprio perfil, dentro do app; editar fica em /perfil/editar
    { href: "/perfil", label: "Perfil" },
    { href: "/cronometro", label: "Cronômetro", iconOnly: true },
  ];

  // no celular, 5 abas com o cronômetro no centro em destaque (perfil fica no avatar do topo)
  const bottomNavItems: NavItem[] = [
    { href: "/feed", label: "Feed", also: ["/pessoas"] },
    { href: "/painel", label: "Painel", also: ["/cronograma"] },
    { href: "/cronometro", label: "Cronômetro", featured: true },
    estudarItem,
    { href: "/grupos", label: "Grupos" },
  ];

  // moderação e admin ficam no menu da conta: na barra, não cabiam
  const accountLinks = [
    { href: "/premium", label: premium ? "Seu premium" : "Seja premium" },
    { href: "/denunciar", label: "Denunciar" },
    ...(isModerator(user) ? [{ href: "/moderacao", label: "Moderação" }] : []),
    ...(isAdmin(user) ? [{ href: "/admin", label: "Administração" }] : []),
  ];

  return (
    // no celular, espaço para a barra de abas fixa embaixo
    <div className="flex min-h-dvh flex-col bg-ink-50 max-md:pb-[calc(3.75rem+env(safe-area-inset-bottom))]">
      <OfflineOwner userId={user.id} />
      <FocaCelebration />
      <header className="sticky top-0 z-20 border-b border-ink-200/70 bg-surface/90 backdrop-blur">
        <div className="mx-auto flex h-14 w-full max-w-6xl items-center justify-between gap-2 px-4 sm:h-16 sm:gap-3 sm:px-6">
          <div className="flex min-w-0 items-center gap-3 sm:gap-6">
            <Link
              href={HOME_PATH}
              prefetch={false}
              aria-label={APP_NAME}
              className="flex shrink-0 items-center gap-2"
            >
              <Logo wordmarkClassName="max-sm:hidden" />
            </Link>

            <MainNav items={navItems} />
          </div>

          <div className="flex shrink-0 items-center gap-1 sm:gap-2">
            <Link
              href="/tutorial"
              prefetch={false}
              data-tour="ajuda"
              aria-label="Ajuda: tutorial e avaliação do site"
              title="Tutorial e avaliação"
              className={buttonClass("ghost", "sm", "size-10 px-0 sm:size-9")}
            >
              <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                <circle cx="12" cy="12" r="9" />
                <path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .9-1 1.6v.6" />
                <path d="M12 17h.01" />
              </svg>
            </Link>
            <ThemeToggle premium={premium} />
            <MessagesLink />
            <NotificationBell />
            <AccountMenu name={user.name} handle={user.handle} links={accountLinks}>
              <Suspense
                fallback={
                  <div
                    className="size-10 rounded-xl bg-ink-100 sm:size-9"
                    aria-hidden
                  />
                }
              >
                <HeaderAvatar userId={user.id} name={user.name} />
              </Suspense>
            </AccountMenu>
          </div>
        </div>
      </header>

      {sanction.mutedUntil ? (
        <div role="status" className="border-b border-amber-200 bg-amber-50 text-amber-900">
          <p className="mx-auto w-full max-w-6xl px-4 py-2.5 text-sm sm:px-6">
            <strong className="font-semibold">Você foi silenciado pela moderação</strong>{" "}
            {formatSanctionUntil(sanction.mutedUntil)}: dá para estudar e ler, mas não
            publicar, comentar ou mandar mensagens.
            {sanction.reason ? ` Motivo: ${sanction.reason}` : ""}
          </p>
        </div>
      ) : null}

      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-5 sm:px-6 sm:py-8">
        {children}
      </main>

      <ActiveTimer userId={user.id} />
      <SessionKeepalive />
      <AuthSync userId={user.id} />
      <NativePushManager userId={user.id} />
      <BottomNav items={bottomNavItems} />
      <AppTour userId={user.id} firstName={firstName} completed={tourDone} />
      <UpcomingAlert
        userId={user.id}
        items={upcoming}
        today={today}
        tourDone={tourDone}
      />

      <footer className="border-t border-ink-100 bg-surface py-5">
        <div className="mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-2 px-4 text-xs text-ink-400 sm:px-6">
          <p>{APP_NAME} · cronômetro, biblioteca e dúvidas no mesmo lugar.</p>
          <nav aria-label="Ajuda" className="flex gap-4">
            <Link href="/tutorial" prefetch={false} className="hover:text-ink-700 hover:underline">
              Tutorial
            </Link>
            <Link href="/avaliar" prefetch={false} className="hover:text-ink-700 hover:underline">
              O que pode melhorar?
            </Link>
            <Link href="/denunciar" prefetch={false} className="hover:text-ink-700 hover:underline">
              Denunciar
            </Link>
          </nav>
        </div>
      </footer>
    </div>
  );
}
