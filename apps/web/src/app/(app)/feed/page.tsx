import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";

import { formatDuration } from "@respondeaki/core";

import { Avatar } from "@/components/avatar";
import { buttonClass } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { getCurrentUser, isModerator } from "@/lib/session";
import { formatDate, formatDateTime } from "@/lib/utils";
import { listFeed, listShareableSessions, type FeedItem } from "@/server/feed";

import { DeletePostButton } from "./delete-post-button";
import { FeedComposer } from "./feed-composer";
import { ShareButton } from "./share-button";

export const metadata: Metadata = { title: "Feed" };

type SearchParams = Promise<{ antes?: string | string[]; sessao?: string | string[] }>;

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

  const [{ items, nextCursor }, sessions] = await Promise.all([
    listFeed(cursor),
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
          Os tempos de estudo e as mesas de quem usa o RespondeAki.
        </p>
      </div>

      {cursor ? (
        <Link href="/feed" className={buttonClass("secondary", "sm")}>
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
          href={`/feed?antes=${nextCursor}`}
          className={buttonClass("secondary", "md", "w-full")}
        >
          Ver mais antigas
        </Link>
      ) : null}
    </div>
  );
}

function FeedCard({
  item,
  isOwn,
  canDelete,
}: {
  item: FeedItem;
  isOwn: boolean;
  canDelete: boolean;
}) {
  return (
    <Card className="overflow-hidden">
      <CardContent className="space-y-4">
        <div className="flex items-center gap-3">
          <Link href={`/u/${item.author.handle}`} className="shrink-0">
            <Avatar
              src={item.author.avatarUrl}
              name={item.author.name}
              className="size-10 rounded-xl text-sm"
            />
          </Link>
          <div className="min-w-0 flex-1">
            <Link
              href={`/u/${item.author.handle}`}
              className="block truncate text-sm font-medium text-ink-900 hover:text-brand-700"
            >
              {item.author.name}
            </Link>
            <p className="truncate text-xs text-ink-400">
              @{item.author.handle} · {formatDateTime(item.createdAt)}
            </p>
          </div>
          {canDelete ? <DeletePostButton postId={item.id} /> : null}
        </div>

        {item.session ? (
          <div className="flex items-baseline gap-2 rounded-xl bg-brand-50 px-4 py-3">
            <span className="text-xl font-semibold text-brand-700">
              ⏱ {formatDuration(item.session.durationSeconds)}
            </span>
            <span className="min-w-0 truncate text-sm text-brand-700">
              {item.session.subject ?? "Estudo livre"}
            </span>
          </div>
        ) : null}

        {isOwn && item.session ? (
          <ShareButton
            postId={item.id}
            data={{
              duration: formatDuration(item.session.durationSeconds),
              subject: item.session.subject ?? "Estudo livre",
              date: formatDate(item.createdAt),
              handle: item.author.handle,
              photoUrl: item.photo?.url ?? null,
            }}
          />
        ) : null}

        {item.text ? (
          <p className="whitespace-pre-line break-words text-sm leading-relaxed text-ink-700">
            {item.text}
          </p>
        ) : null}
      </CardContent>

      {item.photo ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={item.photo.url}
          width={item.photo.width}
          height={item.photo.height}
          alt={`Foto publicada por ${item.author.name}`}
          loading="lazy"
          className="h-auto max-h-[36rem] w-full bg-ink-100 object-contain"
        />
      ) : null}
    </Card>
  );
}
