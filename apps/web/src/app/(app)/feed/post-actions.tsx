"use client";

import Link from "next/link";
import { useCallback, useEffect, useState, type FormEvent } from "react";

import { MAX_FEED_COMMENT } from "@respondeaki/core";

import { Avatar } from "@/components/avatar";
import { Button } from "@/components/ui/button";
import { ConfirmButton } from "@/components/ui/confirm-button";
import { FieldError, Input } from "@/components/ui/form";
import type { FeedCommentItem } from "@/lib/social";
import { formatDateTime } from "@/lib/utils";
import { hapticLight } from "@/lib/haptics";
import { ReportButton } from "@/components/report-button";
import { ShareLinkButton } from "@/components/share-link-button";

type Props = {
  postId: string;
  initialLiked: boolean;
  initialLikes: number;
  initialComments: number;
  /** na página da publicação, os comentários já vêm abertos */
  startOpen?: boolean;
};

type CommentsResponse = { comments?: FeedCommentItem[]; error?: string } | null;

export function PostActions({
  postId,
  initialLiked,
  initialLikes,
  initialComments,
  startOpen = false,
}: Props) {
  const [liked, setLiked] = useState(initialLiked);
  const [likes, setLikes] = useState(initialLikes);
  const [liking, setLiking] = useState(false);

  const [open, setOpen] = useState(startOpen);
  const [comments, setComments] = useState<FeedCommentItem[] | null>(null);
  const [commentCount, setCommentCount] = useState(initialComments);
  const [loadFailed, setLoadFailed] = useState(false);

  const [text, setText] = useState("");
  const [sending, setSending] = useState(false);
  const [removing, setRemoving] = useState<string | null>(null);
  const [error, setError] = useState<string>();

  const url = `/api/feed/${postId}/comments`;

  async function toggleLike() {
    const next = !liked;
    if (next) hapticLight();
    // mostra na hora e desfaz se o servidor recusar
    setLiked(next);
    setLikes((value) => value + (next ? 1 : -1));
    setLiking(true);
    try {
      const response = await fetch(`/api/feed/${postId}/like`, {
        method: next ? "PUT" : "DELETE",
      });
      if (!response.ok) throw new Error();
    } catch {
      setLiked(!next);
      setLikes((value) => value + (next ? -1 : 1));
    } finally {
      setLiking(false);
    }
  }

  const show = useCallback((items: FeedCommentItem[]) => {
    setComments(items);
    setCommentCount((count) => (items.length < 200 ? items.length : count));
  }, []);

  const load = useCallback(async () => {
    setLoadFailed(false);
    try {
      const response = await fetch(url);
      const data = (await response.json()) as CommentsResponse;
      if (!response.ok || !data?.comments) throw new Error();
      show(data.comments);
    } catch {
      setLoadFailed(true);
    }
  }, [url, show]);

  useEffect(() => {
    if (open) void load();
  }, [open, load]);

  async function send(event: FormEvent) {
    event.preventDefault();
    const value = text.trim();
    if (!value || sending) return;

    setSending(true);
    setError(undefined);
    try {
      const response = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text: value }),
      });
      const data = (await response.json().catch(() => null)) as CommentsResponse;
      if (!response.ok || !data?.comments) {
        throw new Error(data?.error ?? "Não foi possível comentar.");
      }
      show(data.comments);
      setLoadFailed(false);
      setText("");
    } catch (cause) {
      setError(
        cause instanceof TypeError
          ? "Sem conexão. Tente de novo."
          : (cause as Error).message,
      );
    } finally {
      setSending(false);
    }
  }

  async function remove(commentId: string) {
    setRemoving(commentId);
    setError(undefined);
    try {
      const response = await fetch(`${url}/${commentId}`, { method: "DELETE" });
      if (!response.ok) throw new Error();
      setComments((items) => items?.filter((item) => item.id !== commentId) ?? null);
      setCommentCount((count) => Math.max(0, count - 1));
    } catch {
      setError("Não foi possível apagar o comentário.");
    } finally {
      setRemoving(null);
    }
  }

  return (
    <div className="border-t border-ink-100 px-5 py-3">
      <div className="flex gap-2">
        <Button
          size="sm"
          variant="ghost"
          disabled={liking}
          aria-pressed={liked}
          aria-label={`${liked ? "Descurtir" : "Curtir"}, ${likes} ${likes === 1 ? "curtida" : "curtidas"}`}
          className={liked ? "text-danger-600" : undefined}
          onClick={() => void toggleLike()}
        >
          <HeartIcon filled={liked} />
          {likes > 0 ? likes : "Curtir"}
        </Button>
        <Button
          size="sm"
          variant="ghost"
          aria-expanded={open}
          onClick={() => setOpen((value) => !value)}
        >
          <CommentIcon />
          {commentCount === 0
            ? "Comentar"
            : `${commentCount} ${commentCount === 1 ? "comentário" : "comentários"}`}
        </Button>
        <ShareLinkButton
          path={`/feed/${postId}`}
          title="Publicação no Fokar"
        />
      </div>

      {open ? (
        <div className="mt-3 space-y-4">
          {loadFailed ? (
            <p className="text-sm text-ink-500">
              Não foi possível carregar os comentários.{" "}
              <button
                type="button"
                className="font-medium text-link-700 hover:underline"
                onClick={() => void load()}
              >
                Tentar de novo
              </button>
            </p>
          ) : comments === null ? (
            <p className="text-sm text-ink-400">Carregando comentários...</p>
          ) : comments.length === 0 ? (
            <p className="text-sm text-ink-400">Nenhum comentário ainda.</p>
          ) : (
            <ul className="space-y-3">
              {comments.map((comment) => (
                <li key={comment.id} className="flex items-start gap-2.5">
                  <Avatar
                    src={comment.author.avatarUrl}
                    name={comment.author.name}
                    className="size-8 rounded-lg text-xs"
                  />
                  <div className="min-w-0 flex-1">
                    <p className="text-xs text-ink-400">
                      <Link
                        href={`/u/${comment.author.handle}`}
                        className="font-medium text-ink-900 hover:text-link-700"
                      >
                        {comment.author.name}
                      </Link>{" "}
                      · {formatDateTime(comment.createdAt)}
                    </p>
                    <p className="whitespace-pre-line break-words text-sm text-ink-700">
                      {comment.text}
                    </p>
                    {comment.isOwn ? null : (
                      <ReportButton targetType="FEED_COMMENT" targetId={comment.id} className="mt-0.5" />
                    )}
                  </div>
                  {comment.canDelete ? (
                    <ConfirmButton
                      size="xs"
                      variant="ghost"
                      className="shrink-0"
                      disabled={removing === comment.id}
                      confirmLabel="Apagar mesmo?"
                      onConfirm={() => void remove(comment.id)}
                    >
                      {removing === comment.id ? "Apagando..." : "Apagar"}
                    </ConfirmButton>
                  ) : null}
                </li>
              ))}
            </ul>
          )}

          <form onSubmit={(event) => void send(event)} className="flex gap-2">
            <Input
              value={text}
              maxLength={MAX_FEED_COMMENT}
              placeholder="Escreva um comentário"
              aria-label="Escreva um comentário"
              onChange={(event) => setText(event.target.value)}
            />
            <Button type="submit" disabled={sending || !text.trim()}>
              {sending ? "Enviando..." : "Enviar"}
            </Button>
          </form>
          <FieldError>{error}</FieldError>
        </div>
      ) : null}
    </div>
  );
}

function HeartIcon({ filled }: { filled: boolean }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className="size-5"
      fill={filled ? "currentColor" : "none"}
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinejoin="round"
      aria-hidden
    >
      <path d="M12 20.5S3.5 15.6 3.5 9.4A4.7 4.7 0 0 1 12 6.6a4.7 4.7 0 0 1 8.5 2.8c0 6.2-8.5 11.1-8.5 11.1Z" />
    </svg>
  );
}

function CommentIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="size-5"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinejoin="round"
      aria-hidden
    >
      <path d="M20.5 11.5a8 8 0 0 1-11.7 7.1L3.5 20l1.4-4.6A8 8 0 1 1 20.5 11.5Z" />
    </svg>
  );
}
