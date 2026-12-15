"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";

import { MESSAGES_CHANGED } from "@/lib/messages";
import { cn } from "@/lib/utils";

/**
 * Entre uma checagem e outra, para não manter o banco acordado à toa. Mensagem
 * enviada ou lida na conversa aberta avisa na hora (MESSAGES_CHANGED).
 */
const MIN_CHECK_MS = 30_000;

/** Ícone das mensagens no topo, com o número de não lidas. */
export function MessagesLink() {
  const pathname = usePathname();
  const lastCheck = useRef(0);
  const [unread, setUnread] = useState(0);
  const active = pathname === "/mensagens" || pathname.startsWith("/mensagens/");

  const check = useCallback(async (force = false) => {
    if (document.visibilityState !== "visible") return;
    if (!force && Date.now() - lastCheck.current < MIN_CHECK_MS) return;
    lastCheck.current = Date.now();
    try {
      const response = await fetch("/api/messages?contar=1");
      if (!response.ok) return;
      const data = (await response.json()) as { unread: number };
      setUnread(data.unread);
    } catch {
      // sem conexão: fica o número que já estava
    }
  }, []);

  useEffect(() => {
    void check();
  }, [pathname, check]);

  useEffect(() => {
    const onVisible = () => void check();
    const onChanged = () => void check(true);
    const timer = window.setInterval(onChanged, MIN_CHECK_MS);
    document.addEventListener("visibilitychange", onVisible);
    window.addEventListener(MESSAGES_CHANGED, onChanged);
    return () => {
      window.clearInterval(timer);
      document.removeEventListener("visibilitychange", onVisible);
      window.removeEventListener(MESSAGES_CHANGED, onChanged);
    };
  }, [check]);

  return (
    <Link
      href="/mensagens"
      prefetch={false}
      aria-current={active ? "page" : undefined}
      aria-label={
        unread === 0
          ? "Mensagens"
          : `Mensagens, ${unread} ${unread === 1 ? "nova" : "novas"}`
      }
      title="Mensagens"
      className={cn(
        "relative grid size-10 place-items-center rounded-xl transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 sm:size-9",
        active
          ? "bg-ink-100 text-ink-900"
          : "text-ink-600 hover:bg-ink-100 hover:text-ink-900",
      )}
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
        <path d="M4 6.5A2.5 2.5 0 0 1 6.5 4h11A2.5 2.5 0 0 1 20 6.5v8a2.5 2.5 0 0 1-2.5 2.5H10l-4.5 3.5V17h0A2.5 2.5 0 0 1 4 14.5z" />
        <path d="M8.5 9h7M8.5 12.5h4.5" />
      </svg>
      {unread > 0 ? (
        <span className="absolute -right-0.5 -top-0.5 grid h-4 min-w-4 place-items-center rounded-full bg-red-600 px-1 text-[10px] font-bold leading-none text-white">
          {unread > 9 ? "9+" : unread}
        </span>
      ) : null}
    </Link>
  );
}
