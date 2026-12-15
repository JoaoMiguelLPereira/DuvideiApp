"use client";

import Link from "next/link";
import { useCallback, useEffect, useState } from "react";

import {
  agendaKindLabels,
  daysBetween,
  relativeDay,
  type AgendaKindValue,
} from "@respondeaki/core";

import { buttonClass } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import type { AgendaEntry } from "@/server/agenda";

const kindIcon: Record<AgendaKindValue, string> = {
  PROVA: "📝",
  TRABALHO: "📂",
  LISTA: "✏️",
  OUTRO: "📌",
};

function formatDay(date: string): string {
  return new Intl.DateTimeFormat("pt-BR", {
    weekday: "short",
    day: "2-digit",
    month: "2-digit",
    timeZone: "UTC",
  }).format(new Date(`${date}T00:00:00Z`));
}

/**
 * Aviso que abre ao entrar no site quando algum compromisso da agenda cai em
 * menos de uma semana. Aparece uma vez por visita (aba aberta); volta a
 * aparecer na próxima visita ou se entrar compromisso novo na lista.
 */
export function UpcomingAlert({
  userId,
  items,
  today,
  tourDone = false,
}: {
  userId: string;
  /** a conta já viu o tutorial */
  tourDone?: boolean;
  items: AgendaEntry[];
  today: string;
}) {
  const [open, setOpen] = useState(false);
  // muda quando a lista muda: compromisso novo ou outro dia faz o aviso voltar
  const signature = `${today}|${items.map((item) => item.id).join(",")}`;
  const storageKey = `fokar:aviso-agenda:${userId}`;

  useEffect(() => {
    if (items.length === 0) return;
    try {
      if (window.sessionStorage.getItem(storageKey) === signature) return;
      // com o tour de boas-vindas aberto, o aviso espera a próxima visita
      if (!tourDone && window.localStorage.getItem(`fokar:tour:${userId}`) !== "done") return;
    } catch {
      return;
    }
    setOpen(true);
  }, [items.length, signature, storageKey, userId, tourDone]);

  const close = useCallback(() => {
    try {
      window.sessionStorage.setItem(storageKey, signature);
    } catch {
      // ignora em navegador restrito
    }
    setOpen(false);
  }, [signature, storageKey]);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, close]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[90] flex items-end justify-center bg-[rgba(10,11,14,0.55)] p-4 sm:items-center"
      onClick={close}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="upcoming-alert-title"
        onClick={(event) => event.stopPropagation()}
        className="w-full max-w-md rounded-2xl bg-surface p-5 shadow-xl ring-1 ring-ink-200/70"
      >
        <p className="text-xs font-semibold uppercase tracking-widest text-amber-700">
          Fique de olho
        </p>
        <h2
          id="upcoming-alert-title"
          className="mt-1 text-lg font-semibold text-ink-900"
        >
          {items.length === 1
            ? "Você tem 1 compromisso em menos de uma semana"
            : `Você tem ${items.length} compromissos em menos de uma semana`}
        </h2>

        <ul className="mt-4 max-h-80 space-y-2 overflow-y-auto">
          {items.map((item) => {
            const soon = daysBetween(today, item.date) <= 1;
            return (
              <li
                key={item.id}
                className={cn(
                  "flex items-start gap-3 rounded-xl px-3 py-2.5 ring-1 ring-inset",
                  item.kind === "PROVA"
                    ? "bg-rose-500/10 ring-rose-400/40"
                    : "bg-ink-50 ring-ink-200/70",
                )}
              >
                <span aria-hidden className="text-lg leading-6">
                  {kindIcon[item.kind]}
                </span>
                <div className="min-w-0 flex-1">
                  <p className="break-words text-sm font-medium text-ink-900">
                    {item.title}
                  </p>
                  <p className="mt-0.5 text-xs text-ink-500">
                    {agendaKindLabels[item.kind]}
                    {item.subject ? ` · ${item.subject.name}` : ""} ·{" "}
                    {formatDay(item.date)}
                    {item.time ? ` às ${item.time}` : ""}
                  </p>
                </div>
                <span
                  className={cn(
                    "shrink-0 text-xs font-semibold",
                    soon ? "text-danger-600" : "text-amber-700",
                  )}
                >
                  {relativeDay(today, item.date)}
                </span>
              </li>
            );
          })}
        </ul>

        <div className="mt-5 flex flex-wrap justify-end gap-2">
          <button
            type="button"
            onClick={close}
            className={buttonClass("ghost", "sm")}
          >
            Ok, entendi
          </button>
          <Link
            href="/painel#agenda"
            onClick={close}
            className={buttonClass("primary", "sm")}
          >
            Ver na agenda
          </Link>
        </div>
      </div>
    </div>
  );
}
