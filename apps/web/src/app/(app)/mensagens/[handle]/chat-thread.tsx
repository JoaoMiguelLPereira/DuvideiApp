"use client";

import Link from "next/link";
import {
  Fragment,
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type FormEvent,
  type KeyboardEvent,
} from "react";

import { MAX_MESSAGE } from "@respondeaki/core";

import { Avatar } from "@/components/avatar";
import { Button } from "@/components/ui/button";
import type { DuelCourse, DuelRecord } from "@/lib/duels";
import { announceMessagesChanged, formatDayLabel } from "@/lib/messages";
import type {
  MessageItem,
  NewMessagesPage,
  PersonRef,
  ThreadPage,
} from "@/lib/social";
import { cn } from "@/lib/utils";

import { DuelCard } from "./duel-card";
import { Reactable } from "./message-reactions";
import { InviteCard, InviteReplyNotice, SessionCard } from "./message-cards";
import {
  StudyAttach,
  type StudyPayload,
  type SubjectOption,
} from "./study-attach";

/**
 * Com a conversa aberta, confere as novas a cada POLL_MIN_MS; a cada conferência
 * vazia o intervalo cresce até POLL_MAX_MS, e volta ao mínimo quando chega ou
 * sai mensagem. Conversa parada quase não pesa no banco.
 */
const POLL_MIN_MS = 5_000;
const POLL_MAX_MS = 20_000;
const POLL_GROWTH = 1.5;
const EPOCH = new Date(0).toISOString();
/** Perto assim do fim, uma mensagem nova rola a tela sozinha. */
const STICK_TO_BOTTOM_PX = 120;

type LocalMessage = MessageItem & { status?: "sending" | "failed" };

/**
 * A resposta a um convite chega como mensagem nova: atualiza o cartão do
 * convite que já está na tela.
 */
function applyReplies(
  list: LocalMessage[],
  incoming: MessageItem[],
): LocalMessage[] {
  const answers = new Map<string, "ACCEPTED" | "DECLINED">();
  for (const message of incoming) {
    if (message.reply?.inviteId) {
      answers.set(message.reply.inviteId, message.reply.accepted ? "ACCEPTED" : "DECLINED");
    }
  }
  if (answers.size === 0) return list;
  return list.map((message) => {
    const answer = answers.get(message.id);
    return answer && message.invite
      ? { ...message, invite: { ...message.invite, status: answer } }
      : message;
  });
}

/** Junta as mensagens novas às que já estão na tela, sem repetir. */
function merge(current: LocalMessage[], incoming: MessageItem[]): LocalMessage[] {
  const known = new Set(current.map((message) => message.id));
  const fresh = incoming.filter((message) => !known.has(message.id));
  if (fresh.length === 0) return current;
  const confirmed = current.filter((message) => !message.status);
  const pending = current.filter((message) => message.status);
  // as que ainda estão saindo ficam por último
  return applyReplies([...confirmed, ...fresh, ...pending], fresh);
}

function timeOf(iso: string): string {
  return new Intl.DateTimeFormat("pt-BR", {
    hour: "2-digit",
    minute: "2-digit",
  }).format(new Date(iso));
}

export function ChatThread({
  other,
  subjects,
  duelCourses = [],
}: {
  other: PersonRef;
  subjects: SubjectOption[];
  /** matérias com questões para duelo */
  duelCourses?: DuelCourse[];
}) {
  const otherFirstName = other.name.split(" ")[0] || other.name;
  const base = `/api/messages/${encodeURIComponent(other.handle)}`;
  const [messages, setMessages] = useState<LocalMessage[]>([]);
  const [hasOlder, setHasOlder] = useState(false);
  const [seenUntil, setSeenUntil] = useState<string | null>(null);
  const [status, setStatus] = useState<"loading" | "ready" | "failed">("loading");
  const [loadingOlder, setLoadingOlder] = useState(false);
  const [draft, setDraft] = useState("");
  const [error, setError] = useState<string | null>(null);
  /** convite sendo respondido agora */
  const [responding, setResponding] = useState<string | null>(null);
  /** mensagem com o seletor de reações aberto */
  const [reactingTo, setReactingTo] = useState<string | null>(null);
  /** reações ainda salvando: a conferência não passa por cima delas */
  const pendingReactions = useRef(new Set<string>());
  const closeReactions = useCallback((open: boolean) => {
    if (!open) setReactingTo(null);
  }, []);
  /** placar dos duelos já terminados da dupla */
  const [duelRecord, setDuelRecord] = useState<DuelRecord | null>(null);

  const loadDuelRecord = useCallback(async () => {
    try {
      const response = await fetch(
        `/api/duels?com=${encodeURIComponent(other.handle)}`,
        { cache: "no-store" },
      );
      if (!response.ok) return;
      const data = (await response.json()) as { record: DuelRecord };
      setDuelRecord(data.record);
    } catch {
      // sem placar: só não aparece
    }
  }, [other.handle]);

  useEffect(() => {
    void loadDuelRecord();
  }, [loadDuelRecord]);

  const scroller = useRef<HTMLDivElement>(null);
  const input = useRef<HTMLTextAreaElement>(null);
  const messagesRef = useRef(messages);
  messagesRef.current = messages;
  /** o que fazer com a rolagem depois de desenhar: ir ao fim ou manter o lugar */
  const scrollIntent = useRef<
    { kind: "bottom" } | { kind: "keep"; fromBottom: number } | null
  >(null);

  const nearBottom = () => {
    const el = scroller.current;
    return !el || el.scrollHeight - el.scrollTop - el.clientHeight < STICK_TO_BOTTOM_PX;
  };

  useLayoutEffect(() => {
    const el = scroller.current;
    const intent = scrollIntent.current;
    if (!el || !intent) return;
    scrollIntent.current = null;
    el.scrollTop =
      intent.kind === "bottom"
        ? el.scrollHeight
        : el.scrollHeight - el.clientHeight - intent.fromBottom;
  }, [messages]);

  const loadFirst = useCallback(async () => {
    setStatus("loading");
    try {
      const response = await fetch(base);
      if (!response.ok) throw new Error();
      const page = (await response.json()) as ThreadPage;
      scrollIntent.current = { kind: "bottom" };
      setMessages(page.messages);
      setHasOlder(page.hasOlder);
      setSeenUntil(page.seenUntil);
      setStatus("ready");
      announceMessagesChanged();
    } catch {
      setStatus("failed");
    }
  }, [base]);

  useEffect(() => {
    void loadFirst();
  }, [loadFirst]);

  /** intervalo atual da conferência */
  const pollDelay = useRef(POLL_MIN_MS);
  /** volta ao ritmo mais rápido já (depois de enviar, a resposta costuma vir logo) */
  const speedUpPolling = useRef<() => void>(() => undefined);

  // confere as novas enquanto a aba está à vista
  useEffect(() => {
    if (status !== "ready") return;
    let busy = false;
    let stopped = false;
    let timer: number | undefined;

    function schedule() {
      if (stopped) return;
      window.clearTimeout(timer);
      timer = window.setTimeout(() => void poll(), pollDelay.current);
    }

    async function poll() {
      if (busy) return;
      // aba escondida: não consulta; volta a conferir ao reaparecer
      if (document.visibilityState !== "visible") return;
      busy = true;
      let gotMessages = false;
      try {
        const last = messagesRef.current.findLast((message) => !message.status);
        // conversa ainda vazia: desde o começo (não usa o relógio do aparelho,
        // que pode estar adiantado e pular a primeira resposta)
        const after = last?.createdAt ?? EPOCH;
        const response = await fetch(
          `${base}?depois=${encodeURIComponent(after)}`,
        );
        if (!response.ok) return;
        const page = (await response.json()) as NewMessagesPage;
        setSeenUntil(page.seenUntil);
        const incoming = page.messages.filter(
          (message) =>
            !messagesRef.current.some((known) => known.id === message.id),
        );
        const reacted = (page.reactions ?? []).filter(
          (item) => !pendingReactions.current.has(item.id),
        );
        if (reacted.length > 0) {
          const byId = new Map(reacted.map((item) => [item.id, item]));
          setMessages((current) =>
            current.map((message) => {
              const update = byId.get(message.id);
              if (
                !update ||
                (update.mine === message.reactions?.mine &&
                  update.theirs === message.reactions?.theirs)
              ) {
                return message;
              }
              return {
                ...message,
                reactions: { mine: update.mine, theirs: update.theirs },
              };
            }),
          );
        }
        if (incoming.length > 0) {
          gotMessages = true;
          if (nearBottom()) scrollIntent.current = { kind: "bottom" };
          setMessages((current) => merge(current, incoming));
          if (incoming.some((message) => !message.fromMe)) announceMessagesChanged();
        }
      } catch {
        // sem conexão: tenta de novo na próxima volta
      } finally {
        busy = false;
        pollDelay.current = gotMessages
          ? POLL_MIN_MS
          : Math.min(POLL_MAX_MS, Math.round(pollDelay.current * POLL_GROWTH));
        schedule();
      }
    }

    const onVisible = () => {
      if (document.visibilityState !== "visible") return;
      pollDelay.current = POLL_MIN_MS;
      void poll();
    };

    speedUpPolling.current = () => {
      pollDelay.current = POLL_MIN_MS;
      schedule();
    };

    schedule();
    document.addEventListener("visibilitychange", onVisible);
    return () => {
      stopped = true;
      speedUpPolling.current = () => undefined;
      window.clearTimeout(timer);
      document.removeEventListener("visibilitychange", onVisible);
    };
  }, [status, base]);

  async function loadOlder() {
    const first = messagesRef.current.find((message) => !message.status);
    if (!first || loadingOlder) return;
    setLoadingOlder(true);
    try {
      const response = await fetch(
        `${base}?antes=${encodeURIComponent(first.createdAt)}`,
      );
      if (!response.ok) throw new Error();
      const page = (await response.json()) as ThreadPage;
      const el = scroller.current;
      if (el) {
        scrollIntent.current = {
          kind: "keep",
          fromBottom: el.scrollHeight - el.clientHeight - el.scrollTop,
        };
      }
      setMessages((current) => {
        const known = new Set(current.map((message) => message.id));
        return [...page.messages.filter((m) => !known.has(m.id)), ...current];
      });
      setHasOlder(page.hasOlder);
    } catch {
      setError("Não foi possível carregar as mensagens antigas.");
    } finally {
      setLoadingOlder(false);
    }
  }

  async function deliver(localId: string, text: string) {
    try {
      const response = await fetch(base, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text }),
      });
      const data = (await response.json().catch(() => null)) as {
        message?: MessageItem;
        error?: string;
      } | null;
      if (!response.ok || !data?.message) {
        throw new Error(data?.error ?? "Não foi possível enviar.");
      }
      const sent = data.message;
      setMessages((current) => {
        // a conferência pode ter trazido a mesma mensagem antes da resposta
        const without = current.filter(
          (message) => message.id !== localId && message.id !== sent.id,
        );
        const confirmed = without.filter((message) => !message.status);
        const pending = without.filter((message) => message.status);
        return [...confirmed, sent, ...pending];
      });
      speedUpPolling.current();
      announceMessagesChanged();
    } catch (cause) {
      setMessages((current) =>
        current.map((message) =>
          message.id === localId ? { ...message, status: "failed" } : message,
        ),
      );
      setError(cause instanceof Error ? cause.message : "Não foi possível enviar.");
    }
  }

  function send(event?: FormEvent) {
    event?.preventDefault();
    const text = draft.trim();
    if (!text) return;
    if (text.length > MAX_MESSAGE) {
      setError(`Use no máximo ${MAX_MESSAGE} caracteres.`);
      return;
    }
    setError(null);
    setDraft("");
    const localId = `local-${Date.now()}-${Math.random().toString(36).slice(2)}`;
    scrollIntent.current = { kind: "bottom" };
    setMessages((current) => [
      ...current,
      {
        id: localId,
        kind: "TEXT",
        text,
        createdAt: new Date().toISOString(),
        fromMe: true,
        reactions: { mine: null, theirs: null },
        status: "sending",
      },
    ]);
    void deliver(localId, text);
    input.current?.focus();
  }

  /** Põe na tela mensagens que o servidor acabou de confirmar. */
  function addConfirmed(items: MessageItem[]) {
    scrollIntent.current = { kind: "bottom" };
    setMessages((current) => {
      const ids = new Set(items.map((item) => item.id));
      const without = current.filter((message) => !ids.has(message.id));
      const confirmed = without.filter((message) => !message.status);
      const pending = without.filter((message) => message.status);
      return applyReplies([...confirmed, ...items, ...pending], items);
    });
    speedUpPolling.current();
    announceMessagesChanged();
  }

  async function sendStudy(payload: StudyPayload): Promise<string | null> {
    try {
      const response = await fetch(base, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = (await response.json().catch(() => null)) as {
        message?: MessageItem;
        error?: string;
      } | null;
      if (!response.ok || !data?.message) {
        return data?.error ?? "Não foi possível enviar.";
      }
      addConfirmed([data.message]);
      return null;
    } catch {
      return "Sem conexão. Tente de novo.";
    }
  }

  async function sendDuel(course: string, seconds: number): Promise<string | null> {
    try {
      const response = await fetch("/api/duels", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ handle: other.handle, course, seconds }),
      });
      const data = (await response.json().catch(() => null)) as {
        message?: MessageItem;
        error?: string;
      } | null;
      if (!response.ok || !data?.message) {
        return data?.error ?? "Não foi possível mandar o desafio.";
      }
      addConfirmed([data.message]);
      return null;
    } catch {
      return "Sem conexão. Tente de novo.";
    }
  }

  async function respond(invite: MessageItem, accept: boolean) {
    setResponding(invite.id);
    setError(null);
    try {
      const response = await fetch(
        `${base}/convites/${encodeURIComponent(invite.id)}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ accept }),
        },
      );
      const data = (await response.json().catch(() => null)) as {
        invite?: MessageItem;
        reply?: MessageItem;
        error?: string;
      } | null;
      if (!response.ok || !data?.invite || !data.reply) {
        throw new Error(data?.error ?? "Não foi possível responder.");
      }
      const updated = data.invite;
      setMessages((current) =>
        current.map((message) => (message.id === updated.id ? updated : message)),
      );
      addConfirmed([data.reply]);
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Não foi possível responder.");
    } finally {
      setResponding(null);
    }
  }

  async function react(message: LocalMessage, emoji: string | null) {
    setReactingTo(null);
    const before = message.reactions ?? { mine: null, theirs: null };
    if (before.mine === emoji) return;
    const setMine = (mine: string | null) =>
      setMessages((current) =>
        current.map((item) =>
          item.id === message.id
            ? {
                ...item,
                reactions: {
                  mine,
                  theirs: item.reactions?.theirs ?? null,
                },
              }
            : item,
        ),
      );
    setMine(emoji);
    if (emoji) navigator.vibrate?.(10);
    pendingReactions.current.add(message.id);
    try {
      const response = await fetch(`${base}/reacoes`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messageId: message.id, emoji }),
      });
      const data = (await response.json().catch(() => null)) as {
        reactions?: { mine: string | null; theirs: string | null };
        error?: string;
      } | null;
      if (!response.ok || !data?.reactions) {
        setMine(before.mine);
        setError(data?.error ?? "Não foi possível reagir agora.");
        return;
      }
      const saved = data.reactions;
      setMessages((current) =>
        current.map((item) =>
          item.id === message.id ? { ...item, reactions: saved } : item,
        ),
      );
    } catch {
      setMine(before.mine);
      setError("Sem conexão. Tente reagir de novo.");
    } finally {
      pendingReactions.current.delete(message.id);
    }
  }

  function reactProps(message: LocalMessage) {
    return {
      fromMe: message.fromMe,
      reactions: message.reactions ?? { mine: null, theirs: null },
      open: reactingTo === message.id,
      otherFirstName,
      disabled: Boolean(message.status),
      onOpenChange: (open: boolean) =>
        open ? setReactingTo(message.id) : closeReactions(false),
      onReact: (emoji: string | null) => void react(message, emoji),
    };
  }

  function retry(message: LocalMessage) {
    setError(null);
    setMessages((current) =>
      current.map((item) =>
        item.id === message.id ? { ...item, status: "sending" } : item,
      ),
    );
    void deliver(message.id, message.text);
  }

  function onKeyDown(event: KeyboardEvent<HTMLTextAreaElement>) {
    // Enter envia; Shift+Enter quebra a linha (e no celular o Enter só quebra)
    if (
      event.key === "Enter" &&
      !event.shiftKey &&
      !event.nativeEvent.isComposing &&
      window.matchMedia("(pointer: fine)").matches
    ) {
      event.preventDefault();
      send();
    }
  }

  // a caixa cresce com o texto até umas cinco linhas
  useLayoutEffect(() => {
    const el = input.current;
    if (!el) return;
    el.style.height = "auto";
    el.style.height = `${Math.min(el.scrollHeight, 140)}px`;
  }, [draft]);

  const lastOwnSeen = (() => {
    if (!seenUntil) return null;
    const own = messages.filter((m) => m.fromMe && !m.status);
    const last = own.at(-1);
    return last && last.createdAt <= seenUntil ? last.id : null;
  })();

  return (
    <div className="flex h-full flex-col">
      <header className="flex items-center gap-3 border-b border-ink-100 px-3 py-2.5 sm:px-4">
        <Link
          href="/mensagens"
          aria-label="Voltar às conversas"
          className="grid size-9 place-items-center rounded-xl text-ink-600 hover:bg-ink-100 hover:text-ink-900 md:hidden"
        >
          <svg
            viewBox="0 0 24 24"
            className="size-5"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden
          >
            <path d="m15 5-7 7 7 7" />
          </svg>
        </Link>
        <Link
          href={`/u/${encodeURIComponent(other.handle)}`}
          className="flex min-w-0 items-center gap-3 rounded-xl pr-2 hover:bg-ink-50"
        >
          <Avatar
            src={other.avatarUrl}
            name={other.name}
            className="size-9 rounded-xl text-xs"
          />
          <div className="min-w-0">
            <p className="truncate text-sm font-semibold text-ink-900">{other.name}</p>
            <p className="truncate text-xs text-ink-500">@{other.handle}</p>
          </div>
        </Link>
        {duelRecord && duelRecord.me + duelRecord.other + duelRecord.draws > 0 ? (
          <div
            className="ml-auto shrink-0 rounded-xl bg-ink-50 px-2.5 py-1 text-center ring-1 ring-inset ring-ink-100"
            title={
              duelRecord.draws > 0
                ? `Duelos: você ${duelRecord.me}, ${otherFirstName} ${duelRecord.other}, ${duelRecord.draws} empate(s)`
                : `Duelos: você ${duelRecord.me}, ${otherFirstName} ${duelRecord.other}`
            }
          >
            <p className="text-[10px] font-medium uppercase tracking-wide text-ink-400">
              ⚔️ Duelos
            </p>
            <p className="text-sm font-semibold tabular-nums text-ink-900">
              {duelRecord.me} <span className="text-ink-400">-</span> {duelRecord.other}
            </p>
          </div>
        ) : null}
      </header>

      <div
        ref={scroller}
        className="min-h-0 flex-1 overflow-y-auto px-3 py-4 sm:px-5"
        aria-live="polite"
        aria-relevant="additions"
      >
        {status === "loading" ? (
          <p className="py-10 text-center text-sm text-ink-400">Carregando...</p>
        ) : status === "failed" ? (
          <p className="py-10 text-center text-sm text-ink-500">
            Não foi possível carregar a conversa.{" "}
            <button
              type="button"
              className="font-medium text-link-700 hover:underline"
              onClick={() => void loadFirst()}
            >
              Tentar de novo
            </button>
          </p>
        ) : messages.length === 0 ? (
          <div className="grid h-full place-items-center text-center">
            <div>
              <Avatar
                src={other.avatarUrl}
                name={other.name}
                className="mx-auto size-16 rounded-2xl text-xl"
              />
              <p className="mt-3 text-sm font-medium text-ink-800">{other.name}</p>
              <p className="mt-1 text-sm text-ink-500">
                Mande a primeira mensagem.
              </p>
            </div>
          </div>
        ) : (
          <ol className="flex flex-col gap-1">
            {hasOlder ? (
              <li className="mb-3 text-center">
                <Button
                  variant="secondary"
                  size="xs"
                  disabled={loadingOlder}
                  onClick={() => void loadOlder()}
                >
                  {loadingOlder ? "Carregando..." : "Mensagens anteriores"}
                </Button>
              </li>
            ) : null}
            {messages.map((message, index) => {
              const previous = messages[index - 1];
              const newDay =
                !previous ||
                new Date(previous.createdAt).toDateString() !==
                  new Date(message.createdAt).toDateString();
              const sameSender =
                !newDay && previous && previous.fromMe === message.fromMe;
              return (
                <Fragment key={message.id}>
                  {newDay ? (
                    <li className="my-3 text-center">
                      <span className="rounded-full bg-ink-100 px-3 py-1 text-xs font-medium text-ink-500">
                        {formatDayLabel(message.createdAt)}
                      </span>
                    </li>
                  ) : null}
                  {message.kind === "INVITE_REPLY" ? (
                    <li className="my-2 flex">
                      <InviteReplyNotice
                        message={message}
                        otherFirstName={otherFirstName}
                        time={timeOf(message.createdAt)}
                      />
                    </li>
                  ) : message.kind === "DUEL" ? (
                    <li
                      className={cn(
                        "flex flex-col",
                        message.fromMe ? "items-end" : "items-start",
                        !newDay && "mt-2",
                      )}
                    >
                      {message.duel ? (
                        <Reactable {...reactProps(message)}>
                          <DuelCard
                            duelId={message.duel.id}
                            fromMe={message.fromMe}
                            otherFirstName={otherFirstName}
                            time={timeOf(message.createdAt)}
                            onFinished={loadDuelRecord}
                          />
                        </Reactable>
                      ) : (
                        <p className="text-xs text-ink-400">Duelo apagado.</p>
                      )}
                    </li>
                  ) : message.kind === "SESSION" || message.kind === "INVITE" ? (
                    <li
                      className={cn(
                        "flex flex-col",
                        message.fromMe ? "items-end" : "items-start",
                        !newDay && "mt-2",
                      )}
                    >
                      <Reactable {...reactProps(message)}>
                        {message.kind === "SESSION" ? (
                          <SessionCard message={message} time={timeOf(message.createdAt)} />
                        ) : (
                          <InviteCard
                            message={message}
                            time={timeOf(message.createdAt)}
                            otherFirstName={otherFirstName}
                            busy={responding === message.id}
                            onRespond={(accept) => void respond(message, accept)}
                          />
                        )}
                      </Reactable>
                      {message.id === lastOwnSeen ? (
                        <span className="mt-0.5 text-[11px] text-ink-400">Visto</span>
                      ) : null}
                    </li>
                  ) : (
                  <li
                    className={cn(
                      "flex flex-col",
                      message.fromMe ? "items-end" : "items-start",
                      !sameSender && !newDay && "mt-2",
                    )}
                  >
                    <Reactable {...reactProps(message)}>
                      <div
                        className={cn(
                          "max-w-full whitespace-pre-wrap break-words rounded-2xl px-3.5 py-2 text-sm leading-relaxed",
                          message.fromMe
                            ? "rounded-br-md bg-brand-600 text-white"
                            : "rounded-bl-md bg-ink-100 text-ink-900",
                          message.status === "sending" && "opacity-70",
                          message.status === "failed" && "bg-red-600",
                        )}
                      >
                        {message.text}
                        <span
                          className={cn(
                            "ml-2 inline-block translate-y-0.5 text-[10px]",
                            message.fromMe ? "text-white/75" : "text-ink-400",
                          )}
                        >
                          {message.status === "sending"
                            ? "enviando"
                            : timeOf(message.createdAt)}
                        </span>
                      </div>
                    </Reactable>
                    {message.status === "failed" ? (
                      <button
                        type="button"
                        className="mt-1 text-xs font-medium text-red-700 hover:underline"
                        onClick={() => retry(message)}
                      >
                        Não enviada · tentar de novo
                      </button>
                    ) : message.id === lastOwnSeen ? (
                      <span className="mt-0.5 text-[11px] text-ink-400">Visto</span>
                    ) : null}
                  </li>
                  )}
                </Fragment>
              );
            })}
          </ol>
        )}
      </div>

      <form
        onSubmit={send}
        className="border-t border-ink-100 bg-surface px-3 py-2.5 sm:px-4"
      >
        {error ? (
          <p role="alert" className="mb-2 text-xs text-red-700">
            {error}
          </p>
        ) : null}
        <div className="flex items-end gap-2">
          <StudyAttach
            otherFirstName={otherFirstName}
            subjects={subjects}
            disabled={status !== "ready"}
            onSend={sendStudy}
            duelCourses={duelCourses}
            onDuel={sendDuel}
          />
          <label htmlFor="message-text" className="sr-only">
            Mensagem para {other.name}
          </label>
          <textarea
            id="message-text"
            ref={input}
            rows={1}
            value={draft}
            maxLength={MAX_MESSAGE}
            placeholder="Escreva uma mensagem"
            disabled={status !== "ready"}
            onChange={(event) => setDraft(event.target.value)}
            onKeyDown={onKeyDown}
            className="max-h-36 min-h-10 flex-1 resize-none rounded-xl border border-ink-200 bg-surface px-3 py-2 text-base text-ink-900 shadow-sm placeholder:text-ink-400 focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-100 disabled:bg-ink-50 sm:text-sm"
          />
          <Button
            type="submit"
            size="sm"
            disabled={status !== "ready" || draft.trim().length === 0}
            aria-label="Enviar"
            className="h-10 shrink-0 sm:h-10"
          >
            <svg
              viewBox="0 0 24 24"
              className="size-[1.125rem]"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.9"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden
            >
              <path d="M4.5 12 20 4.5 13.5 20l-2.2-6.3z" />
              <path d="m11.3 13.7 4.2-4.2" />
            </svg>
            <span className="max-sm:hidden">Enviar</span>
          </Button>
        </div>
      </form>
    </div>
  );
}
