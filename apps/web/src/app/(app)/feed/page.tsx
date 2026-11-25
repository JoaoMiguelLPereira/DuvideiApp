import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";

import { formatDuration } from "@respondeaki/core";

import { buttonClass } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { APP_NAME } from "@/lib/brand";
import { getCurrentUser, isModerator } from "@/lib/session";
import { formatDateTime } from "@/lib/utils";
import { listFeed, listShareableSessions } from "@/server/feed";

import { FeedCard } from "./feed-card";
import { FeedComposer } from "./feed-composer";

export const metadata: Metadata = { title: "Feed" };

type SearchParams = Promise<{
  antes?: string | string[];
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
  const onlyFollowing = first(params.ver) === "seguindo";
  const base = onlyFollowing ? "/feed?ver=seguindo" : "/feed";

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
      <div>
        <h1 className="text-2xl font-semibold tracking-tight text-ink-900">
          Feed
        </h1>
        <p className="mt-1 text-sm text-ink-500">
          Os tempos de estudo e as mesas de quem usa o {APP_NAME}.
        </p>
      </div>

      <nav className="flex gap-2" aria-label="Publicações mostradas">
        {[
          { href: "/feed", label: "Todos", active: !onlyFollowing },
          {
            href: "/feed?ver=seguindo",
            label: "Seguindo",
            active: onlyFollowing,
          },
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

      {cursor ? (
        <Link href={base} className={buttonClass("secondary", "sm")}>
          ← Voltar ao começo
        </Link>
      ) : (
        <Card>
          <CardHeader>
            <CardTitle>Publicar</CardTitle>
            <CardDescription>
              Todos os usuários logados vão ver. Escolha um tempo, uma foto ou
              os dois.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <FeedComposer
              key={initialSessionId}
              sessions={options}
              initialSessionId={initialSessionId}
            />
          </CardContent>
        </Card>
      )}

      {items.length === 0 ? (
        <p className="py-10 text-center text-sm text-ink-500">
          {cursor
            ? "Não há publicações mais antigas."
            : onlyFollowing
            ? "Nada por aqui ainda. Siga alguém em Pessoas."
            : "Ninguém publicou ainda. Que tal ser a primeira pessoa?"}
        </p>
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
