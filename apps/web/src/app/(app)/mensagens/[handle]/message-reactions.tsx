"use client";

import { useEffect, useRef, type HTMLAttributes, type ReactNode } from "react";

import { MESSAGE_REACTIONS } from "@respondeaki/core";

import type { MessageReactions } from "@/lib/social";
import { cn } from "@/lib/utils";

const LONG_PRESS_MS = 450;
/** Dedo que andou mais que isso está rolando a conversa, não segurando. */
const MOVE_TOLERANCE_PX = 10;

/**
 * Gestos no balão: dois toques (ou clique duplo) dão ❤️; segurar abre as
 * reações. Devolve props para espalhar no elemento do balão.
 */
function useReactGestures({
  onDoubleTap,
  onLongPress,
  disabled = false,
}: {
  onDoubleTap: () => void;
  onLongPress: () => void;
  disabled?: boolean;
}): HTMLAttributes<HTMLElement> {
  const timer = useRef<number | undefined>(undefined);
  const start = useRef<{ x: number; y: number } | null>(null);
  const pressed = useRef(false);
  const lastTap = useRef(0);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  if (disabled) return {};

  function cancel() {
    window.clearTimeout(timer.current);
    start.current = null;
  }

  return {
    onTouchStart(event) {
      const touch = event.touches[0];
      if (!touch) return;
      pressed.current = false;
      start.current = { x: touch.clientX, y: touch.clientY };
      window.clearTimeout(timer.current);
      timer.current = window.setTimeout(() => {
        pressed.current = true;
        navigator.vibrate?.(15);
        onLongPress();
      }, LONG_PRESS_MS);
    },
    onTouchMove(event) {
      const touch = event.touches[0];
      if (!touch || !start.current) return;
      const dx = touch.clientX - start.current.x;
      const dy = touch.clientY - start.current.y;
      if (Math.hypot(dx, dy) > MOVE_TOLERANCE_PX) cancel();
    },
    onTouchEnd(event) {
      cancel();
      // segurou: o toque já virou o menu de reações
      if (pressed.current) {
        event.preventDefault();
        return;
      }
      const now = Date.now();
      if (now - lastTap.current < 300) {
        lastTap.current = 0;
        event.preventDefault();
        onDoubleTap();
      } else {
        lastTap.current = now;
      }
    },
    onTouchCancel: cancel,
    onDoubleClick(event) {
      // no toque, o duplo já foi tratado acima
      if (event.detail === 0) return;
      window.getSelection()?.removeAllRanges();
      onDoubleTap();
    },
    onContextMenu(event) {
      // segurar no celular não abre o menu do navegador por cima
      if (pressed.current) event.preventDefault();
    },
  };
}

/**
 * Envolve um balão (ou cartão) do chat: dois toques dão ❤️, segurar (ou o
 * botão 🙂, ao passar o mouse) abre as reações, e elas aparecem embaixo.
 */
export function Reactable({
  children,
  fromMe,
  reactions,
  open,
  otherFirstName,
  disabled = false,
  onOpenChange,
  onReact,
}: {
  children: ReactNode;
  fromMe: boolean;
  reactions: MessageReactions;
  open: boolean;
  otherFirstName: string;
  /** mensagem ainda saindo: nada para reagir */
  disabled?: boolean;
  onOpenChange: (open: boolean) => void;
  onReact: (emoji: string | null) => void;
}) {
  const box = useRef<HTMLDivElement>(null);
  const gestures = useReactGestures({
    disabled,
    onDoubleTap: () => onReact(reactions.mine === "❤️" ? null : "❤️"),
    onLongPress: () => onOpenChange(true),
  });

  // fecha ao tocar fora ou apertar Esc
  useEffect(() => {
    if (!open) return;
    function onPointer(event: PointerEvent) {
      if (!box.current?.contains(event.target as Node)) onOpenChange(false);
    }
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") onOpenChange(false);
    }
    document.addEventListener("pointerdown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, [open, onOpenChange]);

  const chips = [
    reactions.theirs
      ? {
          emoji: reactions.theirs,
          mine: false,
          label: `${otherFirstName} reagiu com ${reactions.theirs}`,
        }
      : null,
    reactions.mine
      ? {
          emoji: reactions.mine,
          mine: true,
          label: `Você reagiu com ${reactions.mine}. Toque para tirar.`,
        }
      : null,
  ].filter((chip) => chip !== null);

  return (
    <div
      ref={box}
      className={cn(
        "group/message relative flex w-full flex-col",
        fromMe ? "items-end" : "items-start",
      )}
    >
      <div
        className={cn(
          "flex w-full items-center gap-1",
          fromMe ? "flex-row-reverse" : "flex-row",
        )}
      >
        <div
          {...gestures}
          className={cn(
            "flex min-w-0 max-w-[85%] flex-col [-webkit-touch-callout:none] sm:max-w-[70%]",
            fromMe ? "items-end" : "items-start",
          )}
        >
          {children}
        </div>
        {disabled ? null : (
          <button
            type="button"
            aria-label="Reagir à mensagem"
            aria-expanded={open}
            className={cn(
              "flex size-7 shrink-0 items-center justify-center rounded-full text-sm transition hover:bg-ink-100 focus-visible:opacity-100",
              open
                ? "opacity-100"
                : "opacity-0 group-hover/message:opacity-100 pointer-coarse:hidden",
            )}
            onClick={() => onOpenChange(!open)}
          >
            🙂
          </button>
        )}
      </div>

      {chips.length > 0 ? (
        <div
          className={cn(
            "relative z-[1] -mt-1.5 flex items-center gap-0.5 rounded-full border border-ink-100 bg-surface px-1.5 py-0.5 text-sm shadow-sm",
            fromMe ? "mr-2" : "ml-2",
          )}
        >
          {chips.map((chip) =>
            chip.mine ? (
              <button
                key="mine"
                type="button"
                className="fokar-reaction-pop leading-none"
                aria-label={chip.label}
                title="Tirar reação"
                onClick={() => onReact(null)}
              >
                {chip.emoji}
              </button>
            ) : (
              <span
                key="theirs"
                className="fokar-reaction-pop leading-none"
                role="img"
                aria-label={chip.label}
              >
                {chip.emoji}
              </span>
            ),
          )}
        </div>
      ) : null}

      {open ? (
        <div
          role="menu"
          aria-label="Escolha uma reação"
          className={cn(
            "fokar-reaction-menu absolute bottom-full z-20 mb-1 flex items-center gap-0.5 rounded-full border border-ink-100 bg-surface px-1.5 py-1 shadow-lg",
            fromMe ? "right-0" : "left-0",
          )}
        >
          {MESSAGE_REACTIONS.map((emoji) => (
            <button
              key={emoji}
              type="button"
              role="menuitem"
              aria-label={`Reagir com ${emoji}`}
              className={cn(
                "flex size-9 items-center justify-center rounded-full text-xl transition hover:scale-125 hover:bg-ink-50",
                reactions.mine === emoji && "bg-brand-50",
              )}
              onClick={() => onReact(reactions.mine === emoji ? null : emoji)}
            >
              {emoji}
            </button>
          ))}
        </div>
      ) : null}
    </div>
  );
}
