"use client";

import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

import { ConversationList } from "./conversation-list";

/**
 * Lista à esquerda e conversa à direita. No celular cabe uma coisa só: a lista
 * em /mensagens e a conversa em /mensagens/@.
 */
export function MessagesShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const inThread = pathname.startsWith("/mensagens/");

  return (
    // altura da tela menos o topo, o espaço do <main> e (no celular) a barra de baixo
    <div className="-mx-4 -my-5 grid h-[calc(100dvh-3.5rem-3.75rem-env(safe-area-inset-bottom))] overflow-hidden border-ink-200/70 bg-surface sm:mx-0 sm:my-0 sm:h-[calc(100dvh-4rem-4rem-3.75rem-env(safe-area-inset-bottom))] sm:rounded-2xl sm:border md:h-[calc(100dvh-4rem-4rem)] md:grid-cols-[20rem_1fr]">
      <aside
        className={cn(
          "min-h-0 border-ink-100 md:border-r",
          inThread && "max-md:hidden",
        )}
      >
        <ConversationList />
      </aside>
      <section className={cn("min-h-0", !inThread && "max-md:hidden")}>
        {children}
      </section>
    </div>
  );
}
