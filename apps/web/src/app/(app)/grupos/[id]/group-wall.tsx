"use client";

import { useRouter } from "next/navigation";
import { useEffect, useRef, useState, type FormEvent } from "react";

import { MAX_GROUP_MESSAGE } from "@respondeaki/core";

import { Alert } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ConfirmButton } from "@/components/ui/confirm-button";
import { Textarea } from "@/components/ui/form";
import { messageOf, sendJson } from "@/lib/send-json";
import { cn, formatDateTime } from "@/lib/utils";
import type { GroupMessageEntry } from "@/server/groups";

/** De quanto em quanto tempo o mural busca mensagens novas. */
const REFRESH_MS = 20_000;

export function GroupWall({
  groupId,
  meId,
  isOwner,
  messages,
}: {
  groupId: string;
  meId: string;
  isOwner: boolean;
  messages: GroupMessageEntry[];
}) {
  const router = useRouter();
  const [text, setText] = useState("");
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const listRef = useRef<HTMLOListElement>(null);

  // mensagens novas dos outros aparecem sozinhas (só com a aba visível)
  useEffect(() => {
    const timer = setInterval(() => {
      if (document.visibilityState === "visible") router.refresh();
    }, REFRESH_MS);
    return () => clearInterval(timer);
  }, [router]);

  const lastId = messages.at(-1)?.id;
  useEffect(() => {
    const list = listRef.current;
    if (list) list.scrollTop = list.scrollHeight;
  }, [lastId]);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!text.trim()) return;
    setPending(true);
    setError(null);
    try {
      await sendJson(`/api/groups/${groupId}/messages`, "POST", { text });
      setText("");
      router.refresh();
    } catch (requestError) {
      setError(messageOf(requestError));
    } finally {
      setPending(false);
    }
  }

  async function remove(messageId: string) {
    setError(null);
    try {
      await sendJson(`/api/groups/${groupId}/messages/${messageId}`, "DELETE");
      router.refresh();
    } catch (requestError) {
      setError(messageOf(requestError));
    }
  }

  return (
    <div className="space-y-4">
      {messages.length === 0 ? (
        <p className="rounded-xl bg-ink-50 p-4 text-center text-sm text-ink-500 ring-1 ring-ink-200/70">
          Nenhuma mensagem ainda. Puxe o assunto!
        </p>
      ) : (
        <ol ref={listRef} className="max-h-[28rem] space-y-3 overflow-y-auto pr-1" aria-label="Mensagens">
          {messages.map((message) => {
            const mine = message.author.id === meId;
            return (
              <li key={message.id} className={cn("flex", mine ? "justify-end" : "justify-start")}>
                <div
                  className={cn(
                    "group max-w-[85%] rounded-2xl px-3.5 py-2",
                    mine ? "bg-ink-900 text-ink-50" : "bg-ink-50 text-ink-900 ring-1 ring-ink-200/70",
                  )}
                >
                  <p className={cn("text-xs font-medium", mine ? "text-ink-50/70" : "text-ink-500")}>
                    {mine ? "Você" : message.author.name} · {formatDateTime(message.createdAt)}
                  </p>
                  <p className="mt-0.5 whitespace-pre-wrap break-words text-sm">{message.text}</p>
                  {mine || isOwner ? (
                    <ConfirmButton
                      size="xs"
                      variant="ghost"
                      className={cn("-ml-2 mt-1", mine && "text-ink-50/70 hover:bg-white/10 hover:text-ink-50")}
                      confirmLabel="Apagar?"
                      onConfirm={() => void remove(message.id)}
                    >
                      Apagar
                    </ConfirmButton>
                  ) : null}
                </div>
              </li>
            );
          })}
        </ol>
      )}

      {error ? <Alert tone="error">{error}</Alert> : null}

      <form onSubmit={submit} className="space-y-2">
        <label htmlFor="group-message" className="sr-only">
          Mensagem
        </label>
        <Textarea
          id="group-message"
          maxLength={MAX_GROUP_MESSAGE}
          value={text}
          onChange={(event) => setText(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === "Enter" && !event.shiftKey) {
              event.preventDefault();
              event.currentTarget.form?.requestSubmit();
            }
          }}
          placeholder="Escreva para o grupo (Enter envia, Shift+Enter pula linha)"
          className="min-h-16"
        />
        <Button type="submit" size="sm" disabled={pending || !text.trim()}>
          {pending ? "Enviando..." : "Enviar"}
        </Button>
      </form>
    </div>
  );
}
