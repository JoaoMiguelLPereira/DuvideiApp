"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useState } from "react";

import { Avatar } from "@/components/avatar";
import { formatShortTime, MESSAGES_CHANGED } from "@/lib/messages";
import type { ConversationItem } from "@/lib/social";
import { cn, safeDecode } from "@/lib/utils";
import { Foca } from "@/components/foca";

/** A conversa aberta avisa na hora (MESSAGES_CHANGED); isto cobre as outras. */
const REFRESH_MS = 30_000;

/** Lista das conversas, da mais recente para a mais antiga. */
export function ConversationList() {
  const pathname = usePathname();
  const [items, setItems] = useState<ConversationItem[] | null>(null);
  const [failed, setFailed] = useState(false);

  const openHandle = pathname.startsWith("/mensagens/")
    ? safeDecode(pathname.slice("/mensagens/".length)).toLowerCase()
    : null;

  /** em segundo plano, só confere com a aba à vista */
  const load = useCallback(async (background = false) => {
    if (background && document.visibilityState !== "visible") return;
    try {
      const response = await fetch("/api/messages");
      if (!response.ok) throw new Error();
      const data = (await response.json()) as {
        conversations: ConversationItem[];
      };
      setItems(data.conversations);
      setFailed(false);
    } catch {
      setFailed(true);
    }
  }, []);

  useEffect(() => {
    void load();
  }, [load, pathname]);

  useEffect(() => {
    const refresh = () => void load(true);
    const timer = window.setInterval(refresh, REFRESH_MS);
    document.addEventListener("visibilitychange", refresh);
    window.addEventListener(MESSAGES_CHANGED, refresh);
    return () => {
      window.clearInterval(timer);
      document.removeEventListener("visibilitychange", refresh);
      window.removeEventListener(MESSAGES_CHANGED, refresh);
    };
  }, [load]);

  return (
    <div className="flex h-full flex-col">
      <div className="flex items-center justify-between gap-2 border-b border-ink-100 px-4 py-3">
        <h1 className="text-lg font-semibold tracking-tight text-ink-900">
          Mensagens
        </h1>
        <Link
          href="/pessoas"
          className="text-sm font-medium text-link-700 hover:underline"
        >
          Nova conversa
        </Link>
      </div>

      <div className="min-h-0 flex-1 overflow-y-auto">
        {items === null ? (
          failed ? (
            <p className="px-4 py-8 text-center text-sm text-ink-500">
              Não foi possível carregar.{" "}
              <button
                type="button"
                className="font-medium text-link-700 hover:underline"
                onClick={() => void load()}
              >
                Tentar de novo
              </button>
            </p>
          ) : (
            <p className="px-4 py-8 text-center text-sm text-ink-400">
              Carregando...
            </p>
          )
        ) : items.length === 0 ? (
          <div className="flex flex-col items-center px-6 py-10 text-center text-sm text-ink-500">
            <Foca mood="dormindo" size={88} />
            <p className="mt-2">Nenhuma conversa ainda.</p>
            <p className="mt-1">
              Abra o perfil de alguém e toque em <strong>Mensagem</strong>, ou{" "}
              <Link href="/pessoas" className="font-medium text-link-700 hover:underline">
                busque uma pessoa
              </Link>
              .
            </p>
          </div>
        ) : (
          <ul className="divide-y divide-ink-100">
            {items.map((item) => {
              const active = item.other.handle === openHandle;
              const unread = item.unread > 0 && !active;
              return (
                <li key={item.id}>
                  <Link
                    href={`/mensagens/${encodeURIComponent(item.other.handle)}`}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "flex items-center gap-3 px-4 py-3 transition-colors",
                      active ? "bg-ink-100" : "hover:bg-ink-50",
                    )}
                  >
                    <Avatar
                      src={item.other.avatarUrl}
                      name={item.other.name}
                      className="size-11 rounded-xl text-sm"
                    />
                    <div className="min-w-0 flex-1">
                      <div className="flex items-baseline justify-between gap-2">
                        <p
                          className={cn(
                            "truncate text-sm text-ink-900",
                            unread ? "font-semibold" : "font-medium",
                          )}
                        >
                          {item.other.name}
                        </p>
                        {item.lastMessage ? (
                          <time
                            dateTime={item.lastMessage.createdAt}
                            className={cn(
                              "shrink-0 text-xs",
                              unread ? "font-semibold text-brand-700" : "text-ink-400",
                            )}
                          >
                            {formatShortTime(item.lastMessage.createdAt)}
                          </time>
                        ) : null}
                      </div>
                      <div className="flex items-center justify-between gap-2">
                        <p
                          className={cn(
                            "truncate text-sm",
                            unread ? "text-ink-800" : "text-ink-500",
                          )}
                        >
                          {item.lastMessage
                            ? `${item.lastMessage.fromMe ? "Você: " : ""}${item.lastMessage.text}`
                            : `@${item.other.handle}`}
                        </p>
                        {unread ? (
                          <span
                            aria-label={`${item.unread} ${item.unread === 1 ? "nova" : "novas"}`}
                            className="grid h-5 min-w-5 shrink-0 place-items-center rounded-full bg-brand-600 px-1.5 text-[11px] font-bold leading-none text-white"
                          >
                            {item.unread > 99 ? "99+" : item.unread}
                          </span>
                        ) : null}
                      </div>
                    </div>
                  </Link>
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </div>
  );
}
