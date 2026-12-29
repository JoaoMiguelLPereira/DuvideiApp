"use client";

import Link from "next/link";
import { useEffect, useState, type CSSProperties } from "react";
import { createPortal } from "react-dom";

import { buttonClass } from "@/components/ui/button";
import { Foca } from "@/components/foca";
import { hapticSuccess } from "@/lib/haptics";
import { formatDuration } from "@respondeaki/core";

/** O fogo acende com uma sessão postada no feed a partir deste tempo. */
const FIRE_SECONDS = 10 * 60;

export type CelebrationDetail =
  | { kind: "session"; sessionId: string; seconds: number }
  | { kind: "fire"; streak: number };

const EVENT = "fokar:celebrate";

/** Pede a comemoração da foca (a tela fica montada no layout do app). */
export function celebrate(detail: CelebrationDetail) {
  window.dispatchEvent(new CustomEvent<CelebrationDetail>(EVENT, { detail }));
}

const CONFETTI = ["#2a62f5", "#ea580c", "#8b5cf6", "#ff4f6d", "#22b861", "#ffc531"];

/**
 * Tela de comemoração: a foca comemorando, confete e o próximo passo. Ouve o
 * evento de celebrate(); toque fora, Esc ou o botão fecham.
 */
export function FocaCelebration() {
  const [detail, setDetail] = useState<CelebrationDetail | null>(null);

  useEffect(() => {
    function onCelebrate(event: Event) {
      setDetail((event as CustomEvent<CelebrationDetail>).detail);
      hapticSuccess();
    }
    window.addEventListener(EVENT, onCelebrate);
    return () => window.removeEventListener(EVENT, onCelebrate);
  }, []);

  useEffect(() => {
    if (!detail) return;
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") setDetail(null);
    }
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [detail]);

  if (!detail || typeof document === "undefined") return null;
  const close = () => setDetail(null);

  let title: string;
  let text: string;
  let action: { href: string; label: string } | null = null;
  if (detail.kind === "fire") {
    title = "Fogo aceso!";
    text =
      detail.streak > 1
        ? `🔥 ${detail.streak} dias seguidos. Volte amanhã para somar mais um!`
        : "🔥 Primeiro dia da sequência. Volte amanhã para somar mais um!";
  } else if (detail.seconds >= FIRE_SECONDS) {
    title = "Sessão concluída!";
    text = `${formatDuration(detail.seconds)} de estudo. Publique no feed para acender o 🔥 de hoje.`;
    action = { href: `/feed?sessao=${detail.sessionId}`, label: "Publicar no feed" };
  } else {
    title = "Sessão salva!";
    text = `${formatDuration(detail.seconds)} de estudo. Com 10 minutos ou mais, a sessão postada no feed acende o 🔥 do dia.`;
  }

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="foca-celebracao-titulo"
      className="fokar-celebrate fixed inset-0 z-[100] flex items-center justify-center bg-black/55 p-4"
      onClick={(event) => {
        if (event.target === event.currentTarget) close();
      }}
    >
      <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
        {Array.from({ length: 28 }, (_, index) => (
          <span
            key={index}
            className="fokar-confetti absolute top-0 h-2.5 w-1.5 rounded-sm"
            style={
              {
                left: `${(index * 37) % 100}%`,
                background: CONFETTI[index % CONFETTI.length],
                animationDelay: `${(index % 7) * 0.12}s`,
                "--spin": `${(index % 2 ? 1 : -1) * (180 + index * 23)}deg`,
              } as CSSProperties
            }
          />
        ))}
      </div>

      <div className="fokar-celebrate-card relative w-full max-w-sm rounded-3xl bg-surface px-6 pt-4 pb-6 text-center shadow-2xl">
        <Foca mood="comemorando" size={168} className="fokar-celebrate-foca mx-auto -mt-20" />
        <h2
          id="foca-celebracao-titulo"
          className="mt-1 text-3xl font-black tracking-tight text-ink-900"
        >
          {title}
        </h2>
        <p className="mt-2 text-base text-ink-600">{text}</p>
        <div className="mt-5 flex flex-col gap-3">
          {action ? (
            <Link
              href={action.href}
              onClick={close}
              className={buttonClass("primary", "lg", "w-full")}
            >
              {action.label}
            </Link>
          ) : null}
          <button
            type="button"
            onClick={close}
            className={buttonClass(action ? "secondary" : "primary", "lg", "w-full")}
            autoFocus
          >
            {action ? "Agora não" : "Valeu, foca!"}
          </button>
        </div>
      </div>
    </div>,
    document.body,
  );
}
