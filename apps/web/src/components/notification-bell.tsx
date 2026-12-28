"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";

import { Avatar } from "@/components/avatar";
import type { NotificationItem } from "@/lib/social";
import { cn, formatDateTime } from "@/lib/utils";
import { FocaEmpty } from "@/components/foca";

/** Entre uma checagem e outra, para não manter o banco acordado à toa. */
const MIN_CHECK_MS = 20_000;

const PHRASES: Record<NotificationItem["type"], string> = {
  LIKE: "curtiu sua publicação",
  COMMENT: "comentou na sua publicação",
  REPLY: "respondeu seu comentário",
  FOLLOW: "começou a seguir você",
};

export function NotificationBell() {
  const pathname = usePathname();
  const root = useRef<HTMLDivElement>(null);
  const lastCheck = useRef(0);
  const [unread, setUnread] = useState(0);
  const [open, setOpen] = useState(false);
  const [items, setItems] = useState<NotificationItem[] | null>(null);
  const [failed, setFailed] = useState(false);

  const check = useCallback(async () => {
    if (document.visibilityState !== "visible") return;
    if (Date.now() - lastCheck.current < MIN_CHECK_MS) return;
    lastCheck.current = Date.now();
    try {
      const response = await fetch("/api/notifications?contar=1");
      if (!response.ok) return;
      const data = (await response.json()) as { unread: number };
      setUnread(data.unread);
    } catch {
      // sem conexão: fica o número que já estava
    }
  }, []);

  // confere ao trocar de página e ao voltar para a aba
  useEffect(() => {
    setOpen(false);
    void check();
  }, [pathname, check]);

  useEffect(() => {
    const listener = () => void check();
    document.addEventListener("visibilitychange", listener);
    return () => document.removeEventListener("visibilitychange", listener);
  }, [check]);

  useEffect(() => {
    if (!open) return;
    const onPointer = (event: PointerEvent) => {
      if (!root.current?.contains(event.target as Node)) setOpen(false);
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("pointerdown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  async function load() {
    setFailed(false);
    try {
      const response = await fetch("/api/notifications");
      if (!response.ok) throw new Error();
      const data = (await response.json()) as { items: NotificationItem[] };
      setItems(data.items);
      setUnread(0);
      lastCheck.current = Date.now();

      if (data.items.some((item) => item.unread)) {
        await fetch("/api/notifications", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ until: data.items[0].createdAt }),
        }).catch(() => null);
      }
    } catch {
      setFailed(true);
    }
  }

  return (
    <div ref={root} className="sm:relative">
      <button
        type="button"
        aria-expanded={open}
        aria-label={
          unread === 0
            ? "Notificações"
            : `Notificações, ${unread} ${unread === 1 ? "nova" : "novas"}`
        }
        className="relative grid size-10 place-items-center rounded-xl text-ink-600 transition-colors hover:bg-ink-100 hover:text-ink-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 sm:size-9"
        onClick={() => {
          if (!open) void load();
          setOpen(!open);
        }}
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
          <path d="M6 10a6 6 0 1 1 12 0c0 5 2 6 2 7H4c0-1 2-2 2-7Z" />
          <path d="M10 20.5a2.2 2.2 0 0 0 4 0" />
        </svg>
        {unread > 0 ? (
          <span className="absolute -right-0.5 -top-0.5 grid h-4 min-w-4 place-items-center rounded-full bg-red-600 px-1 text-[10px] font-bold leading-none text-white">
            {unread > 9 ? "9+" : unread}
          </span>
        ) : null}
      </button>

      {open ? (
        <section
          aria-label="Notificações"
          className="absolute inset-x-4 top-full z-30 mt-2 overflow-hidden rounded-2xl bg-surface shadow-lg ring-1 ring-ink-200 sm:inset-x-auto sm:right-0 sm:w-80"
        >
          <h2 className="border-b border-ink-100 px-4 py-3 text-sm font-semibold text-ink-900">
            Notificações
          </h2>
          <div className="max-h-[70dvh] overflow-y-auto sm:max-h-96">
            {failed ? (
              <p className="px-4 py-6 text-center text-sm text-ink-500">
                Não foi possível carregar.{" "}
                <button
                  type="button"
                  className="font-medium text-link-700 hover:underline"
                  onClick={() => void load()}
                >
                  Tentar de novo
                </button>
              </p>
            ) : items === null ? (
              <p className="px-4 py-6 text-center text-sm text-ink-400">
                Carregando...
              </p>
            ) : items.length === 0 ? (
              <FocaEmpty mood="dormindo" size={64} className="px-4">
                Nada por aqui ainda.
              </FocaEmpty>
            ) : (
              <ul className="divide-y divide-ink-100">
                {items.map((item) => (
                  <li key={item.id}>
                    <Link
                      href={item.href}
                      onClick={() => setOpen(false)}
                      className={cn(
                        "flex items-start gap-3 px-4 py-3 hover:bg-ink-50",
                        item.unread && "bg-brand-50",
                      )}
                    >
                      <Avatar
                        src={item.actor.avatarUrl}
                        name={item.actor.name}
                        className="size-9 rounded-xl text-xs"
                      />
                      <div className="min-w-0 flex-1">
                        <p className="break-words text-sm text-ink-700">
                          <span className="font-medium text-ink-900">
                            {item.actor.name}
                          </span>{" "}
                          {PHRASES[item.type]}
                          {item.preview ? `: “${item.preview}”` : ""}
                        </p>
                        <p className="mt-0.5 text-xs text-ink-400">
                          {formatDateTime(item.createdAt)}
                        </p>
                      </div>
                      {item.unread ? (
                        <span
                          role="img"
                          aria-label="Nova"
                          className="mt-1.5 size-2 shrink-0 rounded-full bg-brand-600"
                        />
                      ) : null}
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </section>
      ) : null}
    </div>
  );
}
