import Link from "next/link";

import { FEED_POST_KIND_LABEL, formatDuration } from "@respondeaki/core";

import { AffinityBadge } from "@/components/affinity-badge";
import { Avatar } from "@/components/avatar";
import { Badge } from "@/components/ui/badge";
import { ShareButton } from "@/components/share-button";
import { Card, CardContent } from "@/components/ui/card";
import { formatDate, formatDateTime } from "@/lib/utils";
import type { FeedItem } from "@/server/feed";

import { DeletePostButton } from "./delete-post-button";
import { PostActions } from "./post-actions";
import { PostPhoto } from "./post-photo";
import { ReportButton } from "@/components/report-button";

export function FeedCard({
  item,
  isOwn,
  canDelete,
  single = false,
}: {
  item: FeedItem;
  isOwn: boolean;
  canDelete: boolean;
  /** sozinho na página da publicação */
  single?: boolean;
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
              className="block truncate text-sm font-medium text-ink-900 hover:text-link-700"
            >
              {item.author.name}
            </Link>
            <p className="truncate text-xs text-ink-400">
              @{item.author.handle}
              {item.author.institution ? ` · ${item.author.institution}` : ""} ·{" "}
              {formatDateTime(item.createdAt)}
            </p>
          </div>
          {isOwn ? null : (
            <ReportButton targetType="FEED_POST" targetId={item.id} className="shrink-0" />
          )}
          {canDelete ? (
            <DeletePostButton
              postId={item.id}
              redirectTo={single ? "/feed" : undefined}
            />
          ) : null}
        </div>

        <div className="flex flex-wrap gap-2">
          <Badge variant="brand">{FEED_POST_KIND_LABEL[item.kind]}</Badge>
          <AffinityBadge affinity={item.author.affinity} />
          {item.hidden ? (
            <Badge variant="warning" title="Só você e a moderação veem por enquanto">
              Em revisão
            </Badge>
          ) : null}
        </div>

        {item.session ? (
          <div className="flex items-baseline gap-2 rounded-xl bg-brand-50 px-4 py-3">
            <span className="text-xl font-semibold text-link-700">
              ⏱ {formatDuration(item.session.durationSeconds)}
            </span>
            <span className="min-w-0 truncate text-sm text-link-700">
              {item.session.subject ?? "Estudo livre"}
            </span>
          </div>
        ) : null}

        {isOwn && item.session ? (
          <ShareButton
            source={{ kind: "post", id: item.id }}
            data={{
              duration: formatDuration(item.session.durationSeconds),
              durationSeconds: item.session.durationSeconds,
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
        <PostPhoto
          src={item.photo.url}
          width={item.photo.width}
          height={item.photo.height}
          alt={`Foto publicada por ${item.author.name}`}
        />
      ) : null}

      <PostActions
        postId={item.id}
        initialLiked={item.liked}
        initialLikes={item.likes}
        initialComments={item.comments}
        startOpen={single}
      />
    </Card>
  );
}
