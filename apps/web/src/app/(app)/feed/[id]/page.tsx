import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";

import { buttonClass } from "@/components/ui/button";
import { getCurrentUser, isModerator } from "@/lib/session";
import { getFeedItem } from "@/server/feed";

import { FeedCard } from "../feed-card";

export const metadata: Metadata = { title: "Publicação" };

export default async function FeedPostPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const user = await getCurrentUser();
  if (!user) redirect("/entrar");

  const { id } = await params;
  const item = await getFeedItem(id, user.id, isModerator(user));

  return (
    <div className="mx-auto max-w-xl space-y-6">
      <Link href="/feed" className={buttonClass("secondary", "sm")}>
        ← Ver o feed
      </Link>

      {item ? (
        <FeedCard
          key={item.id}
          item={item}
          isOwn={item.author.id === user.id}
          canDelete={item.author.id === user.id || isModerator(user)}
          single
        />
      ) : (
        <p className="py-10 text-center text-sm text-ink-500">
          Esta publicação não existe mais.
        </p>
      )}
    </div>
  );
}
