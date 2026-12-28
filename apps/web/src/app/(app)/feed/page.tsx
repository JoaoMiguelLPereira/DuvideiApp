import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";

import { formatDuration } from "@respondeaki/core";

import { buttonClass } from "@/components/ui/button";
import { EdgeSnowman } from "@/components/timer-snowman";
import { Card } from "@/components/ui/card";
import { APP_NAME } from "@/lib/brand";
import { getCurrentUser, isModerator } from "@/lib/session";
import { formatDateTime } from "@/lib/utils";
import { listFeed, listShareableSessions } from "@/server/feed";

import { FeedCard } from "./feed-card";
import { FeedComposer } from "./feed-composer";
import { FriendsRanking } from "./friends-ranking";
import { PeopleSearch } from "./people-search";
import { PlusIcon } from "@/components/ui/icons";
import { FocaEmpty } from "@/components/foca";

export const metadata: Metadata = { title: "Feed" };

type SearchParams = Promise<{
  antes?: string | string[];
  periodo?: string | string[];
  sessao?: string | string[];
  ver?: string | string[];
}>;

function first(value: string | string[] | undefined): string | undefined {
  return Array.isArray(value) ? value[0] : value;
}

export default async function FeedPage({
  searchParams,
}: {
  searchParams: SearchParams;
}) {
  const user = await getCurrentUser();
  if (!user) redirect("/entrar");

  const params = await searchParams;
  const cursor = first(params.antes);
  const requestedSession = first(params.sessao);
  const view = first(params.ver);
  const ranking = view === "ranking";
  const onlyFollowing = view === "seguindo";
  const base = onlyFollowing ? "/feed?ver=seguindo" : "/feed";

  const header = (
    <>
      <div>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h1 className="text-2xl font-semibold tracking-tight text-ink-900">
            Feed
          </h1>
          <PeopleSearch />
        </div>
        <p className="mt-1 text-sm text-ink-500">
          {ranking
            ? "Quem estudou mais entre você e seus amigos."
            : `Estudos, projetos, pesquisas e dúvidas de quem usa o ${APP_NAME}.`}
        </p>
      </div>

      <nav className="flex gap-2" aria-label="Abas do feed">
        {[
          {
            href: "/feed",
            label: "Todos",
            active: !onlyFollowing && !ranking,
          },
          {
            href: "/feed?ver=seguindo",
            label: "Seguindo",
            active: onlyFollowing,
          },
          { href: "/feed?ver=ranking", label: "🏆 Ranking", active: ranking },
        ].map((tab) => (
          <Link
            key={tab.href}
            href={tab.href}
            aria-current={tab.active ? "page" : undefined}
            className={buttonClass(tab.active ? "primary" : "secondary", "sm")}
          >
            {tab.label}
          </Link>
        ))}
      </nav>
    </>
  );

  if (ranking) {
    return (
      <div className="mx-auto max-w-xl space-y-6">
        {header}
        <FriendsRanking
          userId={user.id}
          period={first(params.periodo) === "mes" ? "mes" : "semana"}
        />
      </div>
    );
  }

  const [{ items, nextCursor }, sessions] = await Promise.all([
    listFeed({ viewerId: user.id, cursor, onlyFollowing }),
    listShareableSessions(user.id),
  ]);

  const options = sessions.map((session) => ({
    id: session.id,
    label: `${formatDuration(session.durationSeconds ?? 0)} · ${session.subject?.name ?? "Estudo livre"} · ${formatDateTime(session.startedAt)}`,
  }));
  const initialSessionId =
    options.find((option) => option.id === requestedSession)?.id ?? "";

  return (
    <div className="mx-auto max-w-xl space-y-6">
      {header}

      {cursor ? (
        <Link href={base} className={buttonClass("secondary", "sm")}>
          ← Voltar ao começo
        </Link>
      ) : (
        <Card className="relative">
          <EdgeSnowman />
          {/* recolhido, para as publicações aparecerem logo; quem vem do
              "Publicar" de uma sessão já encontra aberto */}
          <details
            key={initialSessionId}
            open={initialSessionId !== ""}
            className="group"
            suppressHydrationWarning
          >
            <summary className="flex cursor-pointer list-none items-center justify-between gap-3 rounded-2xl px-5 py-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 [&::-webkit-details-marker]:hidden">
              <span>
                <span className="block text-base font-semibold text-ink-900">
                  Publicar
                </span>
                <span className="block text-sm text-ink-500">
                  Um estudo, um projeto, uma pesquisa ou uma dúvida.
                </span>
              </span>
              <span
                aria-hidden
                className="grid size-9 shrink-0 place-items-center rounded-full bg-brand-600 text-white transition-transform group-open:rotate-45"
              >
                <PlusIcon className="size-5" />
              </span>
            </summary>
            <div className="px-5 pb-5">
              <p className="mb-4 text-sm text-ink-500">
                Todos os usuários logados vão ver.
              </p>
              <FeedComposer
                sessions={options}
                initialSessionId={initialSessionId}
              />
            </div>
          </details>
        </Card>
      )}

      {items.length === 0 ? (
        <FocaEmpty mood={cursor ? "dormindo" : "pensando"} className="py-10">
          {cursor
            ? "Não há publicações mais antigas."
            : onlyFollowing
            ? "Nada por aqui ainda. Siga alguém em Pessoas."
            : "Ninguém publicou ainda. Que tal ser a primeira pessoa?"}
        </FocaEmpty>
      ) : (
        items.map((item) => (
          <FeedCard
            key={item.id}
            item={item}
            isOwn={item.author.id === user.id}
            canDelete={item.author.id === user.id || isModerator(user)}
          />
        ))
      )}

      {nextCursor ? (
        <Link
          href={`${base}${onlyFollowing ? "&" : "?"}antes=${nextCursor}`}
          className={buttonClass("secondary", "md", "w-full")}
        >
          Ver mais antigas
        </Link>
      ) : null}
    </div>
  );
}
