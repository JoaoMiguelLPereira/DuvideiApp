"use client";

import Link from "next/link";

import { formatDuration } from "@respondeaki/core";

import { Button } from "@/components/ui/button";
import type { MessageItem } from "@/lib/social";
import { cn } from "@/lib/utils";

/** "hoje às 14:00", "amanhã às 9:30" ou "sáb., 6 de dez. às 14:00". */
export function formatInviteTime(iso: string, now = new Date()): string {
  const date = new Date(iso);
  const time = new Intl.DateTimeFormat("pt-BR", {
    hour: "2-digit",
    minute: "2-digit",
  }).format(date);
  const tomorrow = new Date(now);
  tomorrow.setDate(now.getDate() + 1);
  if (date.toDateString() === now.toDateString()) return `hoje às ${time}`;
  if (date.toDateString() === tomorrow.toDateString()) return `amanhã às ${time}`;
  const day = new Intl.DateTimeFormat("pt-BR", {
    weekday: "short",
    day: "numeric",
    month: "short",
  }).format(date);
  return `${day} às ${time}`;
}

function CardIcon({ path }: { path: React.ReactNode }) {
  return (
    <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-brand-50 text-brand-700">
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
        {path}
      </svg>
    </span>
  );
}

const cardClass = (fromMe: boolean) =>
  cn(
    "w-72 max-w-[85%] rounded-2xl border bg-surface p-3.5 text-sm shadow-xs",
    fromMe ? "rounded-br-md border-brand-500/40" : "rounded-bl-md border-ink-200",
  );

function Note({ text }: { text: string }) {
  if (!text) return null;
  return (
    <p className="mt-2.5 whitespace-pre-wrap break-words border-t border-ink-100 pt-2.5 text-ink-700">
      {text}
    </p>
  );
}

export function SessionCard({
  message,
  time,
}: {
  message: MessageItem;
  time: string;
}) {
  const session = message.session;
  return (
    <div className={cardClass(message.fromMe)}>
      <div className="flex items-start gap-3">
        <CardIcon
          path={
            <>
              <circle cx="12" cy="13" r="7.5" />
              <path d="M12 9.5V13l2.5 2M10 2.5h4" />
            </>
          }
        />
        <div className="min-w-0 flex-1">
          <p className="text-xs font-medium uppercase tracking-wide text-ink-500">
            Sessão de estudo
          </p>
          {session ? (
            <>
              <p className="mt-0.5 truncate font-semibold text-ink-900">
                {session.subjectName ?? "Estudo livre"}
              </p>
              <p className="mt-0.5 text-ink-600">
                <span className="font-semibold tabular-nums text-ink-900">
                  {formatDuration(session.durationSeconds)}
                </span>
                {" · "}
                {new Intl.DateTimeFormat("pt-BR", {
                  day: "numeric",
                  month: "short",
                }).format(new Date(session.startedAt))}
                {session.mode === "POMODORO" ? " · Pomodoro" : ""}
              </p>
              {session.note ? (
                <p className="mt-1 line-clamp-3 text-xs italic text-ink-500">
                  “{session.note}”
                </p>
              ) : null}
            </>
          ) : (
            <p className="mt-0.5 text-ink-500">Esta sessão foi apagada.</p>
          )}
        </div>
      </div>
      <Note text={message.text} />
      <p className="mt-2 text-right text-[10px] text-ink-400">{time}</p>
    </div>
  );
}

const STATUS_LABEL = {
  ACCEPTED: "Aceito",
  DECLINED: "Recusado",
} as const;

export function InviteCard({
  message,
  time,
  otherFirstName,
  busy,
  onRespond,
}: {
  message: MessageItem;
  time: string;
  otherFirstName: string;
  busy: boolean;
  onRespond: (accept: boolean) => void;
}) {
  const invite = message.invite;
  if (!invite) return null;
  const expired =
    invite.status === "PENDING" && new Date(invite.expiresAt) < new Date();
  const when = invite.at ? formatInviteTime(invite.at) : "agora";
  const cronometroHref = invite.subjectId
    ? `/cronometro?materia=${encodeURIComponent(invite.subjectId)}`
    : "/cronometro";

  return (
    <div className={cardClass(message.fromMe)}>
      <div className="flex items-start gap-3">
        <CardIcon
          path={
            <>
              <rect x="4" y="5" width="16" height="15" rx="2" />
              <path d="M4 10h16M9 3v4M15 3v4" />
            </>
          }
        />
        <div className="min-w-0 flex-1">
          <p className="text-xs font-medium uppercase tracking-wide text-ink-500">
            {message.fromMe ? "Você convidou para estudar" : "Convite para estudar"}
          </p>
          <p className="mt-0.5 font-semibold text-ink-900">
            {invite.subjectName ?? "Estudo livre"}
          </p>
          <p className="mt-0.5 text-ink-600 first-letter:uppercase">{when}</p>
        </div>
      </div>

      <Note text={message.text} />

      <div className="mt-3">
        {invite.status !== "PENDING" ? (
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span
              className={cn(
                "rounded-full px-2.5 py-1 text-xs font-semibold",
                invite.status === "ACCEPTED"
                  ? "bg-emerald-50 text-emerald-700"
                  : "bg-ink-100 text-ink-500",
              )}
            >
              {STATUS_LABEL[invite.status]}
            </span>
            {invite.status === "ACCEPTED" ? (
              <Link
                href={cronometroHref}
                className="text-xs font-semibold text-link-700 hover:underline"
              >
                Abrir cronômetro →
              </Link>
            ) : null}
          </div>
        ) : expired ? (
          <span className="rounded-full bg-ink-100 px-2.5 py-1 text-xs font-semibold text-ink-500">
            Expirou
          </span>
        ) : message.fromMe ? (
          <span className="text-xs text-ink-500">
            Esperando {otherFirstName} responder
          </span>
        ) : (
          <div className="grid grid-cols-2 gap-2">
            <Button
              size="xs"
              variant="secondary"
              disabled={busy}
              onClick={() => onRespond(false)}
            >
              Recusar
            </Button>
            <Button size="xs" disabled={busy} onClick={() => onRespond(true)}>
              {busy ? "Aguarde..." : "Aceitar"}
            </Button>
          </div>
        )}
      </div>
      <p className="mt-2 text-right text-[10px] text-ink-400">{time}</p>
    </div>
  );
}

/** A resposta ao convite aparece como um aviso no meio da conversa. */
export function InviteReplyNotice({
  message,
  otherFirstName,
  time,
}: {
  message: MessageItem;
  otherFirstName: string;
  time: string;
}) {
  const accepted = message.reply?.accepted ?? false;
  const who = message.fromMe ? "Você" : otherFirstName;
  return (
    <p className="mx-auto rounded-full bg-ink-100 px-3 py-1 text-center text-xs text-ink-600">
      {accepted ? "✅ " : ""}
      <span className="font-semibold text-ink-800">{who}</span>{" "}
      {accepted ? "aceitou" : "recusou"} o convite para estudar · {time}
    </p>
  );
}
