"use client";

import Link from "next/link";
import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type FormEvent,
  type KeyboardEvent,
} from "react";

import { MAX_FEED_COMMENT } from "@respondeaki/core";

import { Avatar } from "@/components/avatar";
import { Button } from "@/components/ui/button";
import { ConfirmButton } from "@/components/ui/confirm-button";
import { FieldError } from "@/components/ui/form";
import type { FeedCommentItem } from "@/lib/social";
import { formatDateTime } from "@/lib/utils";
import { hapticLight } from "@/lib/haptics";
import { ReportButton } from "@/components/report-button";
import { ShareLinkButton } from "@/components/share-link-button";

import { LikersButton } from "./likers-button";

type Props = {
  postId: string;
  initialLiked: boolean;
  initialLikes: number;
  initialComments: number;
  /** na página da publicação, os comentários já vêm abertos */
  startOpen?: boolean;
};

type CommentsResponse = { comments?: FeedCommentItem[]; error?: string } | null;

type ReplyTarget = { id: string; name: string; handle: string };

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
  const [replyTo, setReplyTo] = useState<ReplyTarget | null>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  // a caixa cresce com o texto até umas dez linhas; daí em diante rola
  useLayoutEffect(() => {
    const el = inputRef.current;
    if (!el) return;
    el.style.height = "auto";
    // scrollHeight não conta a borda: sem somá-la, aparece barra de rolagem à toa
    const border = el.offsetHeight - el.clientHeight;
    el.style.height = `${Math.min(el.scrollHeight + border, 240)}px`;
  }, [text, open]);

  // respostas ficam embaixo do comentário do topo; se o do topo não veio
  // (bloqueado ou fora da lista), a resposta aparece solta
  const threads = useMemo(() => {
    if (!comments) return null;
    const present = new Set(comments.map((item) => item.id));
    const replies = new Map<string, FeedCommentItem[]>();
    const tops: FeedCommentItem[] = [];
    for (const item of comments) {
      if (item.parentId && present.has(item.parentId)) {
        const list = replies.get(item.parentId) ?? [];
        list.push(item);
        replies.set(item.parentId, list);
      } else {
        tops.push(item);
      }
    }
    return tops.map((top) => ({ top, replies: replies.get(top.id) ?? [] }));
  }, [comments]);

  function startReply(comment: FeedCommentItem) {
    setReplyTo({
      id: comment.id,
      name: comment.author.name,
      handle: comment.author.handle,
    });
    setError(undefined);
    const mention = `@${comment.author.handle} `;
    setText((current) =>
      current.trim() === "" || /^@\S+\s*$/.test(current) ? mention : current,
    );
    requestAnimationFrame(() => {
      const input = inputRef.current;
      if (!input) return;
      input.focus();
      input.setSelectionRange(input.value.length, input.value.length);
    });
  }

  function cancelReply() {
    setReplyTo(null);
    setText((current) => (/^@\S+\s*$/.test(current) ? "" : current));
  }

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

  // Enter quebra a linha (comentário longo é o caso comum); Ctrl/⌘+Enter envia
  function onKeyDown(event: KeyboardEvent<HTMLTextAreaElement>) {
    if (
      event.key === "Enter" &&
      (event.ctrlKey || event.metaKey) &&
      !event.nativeEvent.isComposing
    ) {
      event.preventDefault();
      event.currentTarget.form?.requestSubmit();
    }
  }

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
        body: JSON.stringify(
          replyTo ? { text: value, parentId: replyTo.id } : { text: value },
        ),
      });
      const data = (await response.json().catch(() => null)) as CommentsResponse;
      if (!response.ok || !data?.comments) {
        throw new Error(data?.error ?? "Não foi possível comentar.");
      }
      show(data.comments);
      setLoadFailed(false);
      setText("");
      setReplyTo(null);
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
      // as respostas do comentário são apagadas junto
      const gone =
        1 +
        (comments?.filter((item) => item.parentId === commentId).length ?? 0);
      setComments(
        (items) =>
          items?.filter(
            (item) => item.id !== commentId && item.parentId !== commentId,
          ) ?? null,
      );
      setCommentCount((count) => Math.max(0, count - gone));
      if (replyTo?.id === commentId) cancelReply();
    } catch {
      setError("Não foi possível apagar o comentário.");
    } finally {
      setRemoving(null);
    }
  }

  return (
    <div className="border-t border-ink-100 px-5 py-3">
      <div className="flex items-center gap-2">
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
          {likes > 0 ? null : "Curtir"}
        </Button>
        {likes > 0 ? <LikersButton postId={postId} count={likes} /> : null}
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
          ) : !threads || threads.length === 0 ? (
            <p className="text-sm text-ink-400">Nenhum comentário ainda.</p>
          ) : (
            <ul className="space-y-3">
              {threads.map(({ top, replies }) => (
                <li key={top.id} className="space-y-3">
                  <CommentRow
                    comment={top}
                    removing={removing === top.id}
                    onReply={() => startReply(top)}
                    onRemove={() => void remove(top.id)}
                  />
                  {replies.length > 0 ? (
                    <ul className="ml-10 space-y-3 border-l-2 border-ink-100 pl-3">
                      {replies.map((reply) => (
                        <li key={reply.id}>
                          <CommentRow
                            comment={reply}
                            small
                            removing={removing === reply.id}
                            onReply={() => startReply(reply)}
                            onRemove={() => void remove(reply.id)}
                          />
                        </li>
                      ))}
                    </ul>
                  ) : null}
                </li>
              ))}
            </ul>
          )}

          {replyTo ? (
            <p className="-mb-2 flex items-center justify-between gap-2 rounded-lg bg-ink-50 px-3 py-1.5 text-xs text-ink-500">
              <span className="truncate">
                Respondendo a{" "}
                <span className="font-medium text-ink-900">{replyTo.name}</span>
              </span>
              <button
                type="button"
                className="shrink-0 font-medium text-link-700 hover:underline"
                onClick={cancelReply}
              >
                Cancelar
              </button>
            </p>
          ) : null}

          <form onSubmit={(event) => void send(event)} className="space-y-1.5">
            <div className="flex items-end gap-2">
              <textarea
                ref={inputRef}
                rows={2}
                value={text}
                maxLength={MAX_FEED_COMMENT}
                placeholder={
                  replyTo ? `Responder ${replyTo.name.split(" ")[0]}` : "Escreva um comentário"
                }
                aria-label={
                  replyTo ? `Responder ${replyTo.name}` : "Escreva um comentário"
                }
                aria-describedby={`comment-hint-${postId}`}
                onChange={(event) => setText(event.target.value)}
                onKeyDown={onKeyDown}
                className="min-h-16 flex-1 resize-none rounded-xl border border-ink-200 bg-surface px-3 py-2 text-base leading-relaxed text-ink-900 shadow-sm placeholder:text-ink-400 focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-100 sm:text-sm"
              />
              <Button type="submit" disabled={sending || !text.trim()} className="shrink-0">
                {sending ? "Enviando..." : "Enviar"}
              </Button>
            </div>
            <p
              id={`comment-hint-${postId}`}
              className="flex justify-between gap-3 text-[11px] text-ink-400"
            >
              <span className="max-sm:hidden">
                Enter quebra a linha · Ctrl+Enter (⌘+Enter no Mac) envia
              </span>
              <span
                className={
                  text.length > MAX_FEED_COMMENT * 0.9 ? "ml-auto text-danger-600" : "ml-auto"
                }
              >
                {text.length}/{MAX_FEED_COMMENT}
              </span>
            </p>
          </form>
          <FieldError>{error}</FieldError>
        </div>
      ) : null}
    </div>
  );
}

function CommentRow({
  comment,
  small = false,
  removing,
  onReply,
  onRemove,
}: {
  comment: FeedCommentItem;
  small?: boolean;
  removing: boolean;
  onReply: () => void;
  onRemove: () => void;
}) {
  return (
    <div className="flex items-start gap-2.5">
      <Avatar
        src={comment.author.avatarUrl}
        name={comment.author.name}
        className={small ? "size-7 rounded-lg text-[10px]" : "size-8 rounded-lg text-xs"}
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
          <CommentText text={comment.text} />
        </p>
        <div className="mt-0.5 flex items-center gap-3">
          <button
            type="button"
            className="text-xs font-medium text-ink-500 hover:text-link-700"
            onClick={onReply}
          >
            Responder
          </button>
          {comment.isOwn ? null : (
            <ReportButton targetType="FEED_COMMENT" targetId={comment.id} />
          )}
        </div>
      </div>
      {comment.canDelete ? (
        <ConfirmButton
          size="xs"
          variant="ghost"
          className="shrink-0"
          disabled={removing}
          confirmLabel="Apagar mesmo?"
          onConfirm={onRemove}
        >
          {removing ? "Apagando..." : "Apagar"}
        </ConfirmButton>
      ) : null}
    </div>
  );
}

/** O @ do começo de uma resposta vira link para o perfil. */
function CommentText({ text }: { text: string }) {
  const match = /^@([a-z0-9._]+)(\s)/i.exec(text);
  if (!match) return <>{text}</>;
  return (
    <>
      <Link
        href={`/u/${match[1]}`}
        className="font-medium text-link-700 hover:underline"
      >
        @{match[1]}
      </Link>
      {text.slice(match[1].length + 1)}
    </>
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
