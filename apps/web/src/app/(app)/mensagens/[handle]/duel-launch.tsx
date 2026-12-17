"use client";

import { useEffect, useState, type CSSProperties } from "react";
import { createPortal } from "react-dom";

const SPARKS = [
  [-90, -60], [90, -60], [-120, 10], [120, 10], [-70, 80], [70, 80], [0, -110], [0, 110],
] as const;

const DURATION_MS = 2400;

/**
 * Animação curta quando a pessoa manda um desafio de duelo: os dois chegam
 * pelos lados, as espadas se cruzam no meio e aparece "Desafio enviado!".
 * Toque em qualquer lugar fecha antes do tempo.
 */
export function DuelLaunch({
  otherName,
  courseTitle,
  onDone,
}: {
  otherName: string;
  courseTitle: string;
  onDone: () => void;
}) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const timer = window.setTimeout(onDone, DURATION_MS);
    navigator.vibrate?.([30, 60, 60]);
    return () => window.clearTimeout(timer);
  }, [onDone]);

  if (!mounted) return null;

  return createPortal(
    <div
      role="status"
      aria-live="assertive"
      onClick={onDone}
      className="fokar-duel-backdrop fixed inset-0 z-[100] grid cursor-pointer place-items-center overflow-hidden bg-black/80 backdrop-blur-sm"
    >
      <div className="relative flex w-full max-w-md flex-col items-center px-6 text-center">
        <div className="relative flex w-full items-center justify-between">
          <div className="fokar-duel-left grid size-20 place-items-center rounded-full bg-brand-600 text-lg font-bold text-white shadow-2xl ring-4 ring-white/20 sm:size-24">
            Você
          </div>

          <div className="pointer-events-none absolute inset-0 grid place-items-center">
            <span className="fokar-duel-flash absolute size-40 rounded-full bg-amber-300 blur-2xl" />
            {SPARKS.map(([dx, dy], index) => (
              <span
                key={index}
                className="fokar-duel-spark absolute size-2 rounded-full bg-amber-200"
                style={{ "--dx": `${dx}px`, "--dy": `${dy}px` } as CSSProperties}
              />
            ))}
            <span className="fokar-duel-swords relative text-6xl drop-shadow-[0_0_18px_rgba(251,191,36,0.8)] sm:text-7xl">
              ⚔️
            </span>
          </div>

          <div className="fokar-duel-right grid size-20 place-items-center rounded-full bg-rose-600 px-2 text-lg font-bold text-white shadow-2xl ring-4 ring-white/20 sm:size-24">
            <span className="line-clamp-2 break-all leading-tight">{otherName}</span>
          </div>
        </div>

        <div className="fokar-duel-text mt-10 space-y-1">
          <p className="text-2xl font-extrabold uppercase tracking-wide text-white sm:text-3xl">
            Desafio enviado!
          </p>
          <p className="text-sm text-white/80">{courseTitle}</p>
          <p className="text-xs text-white/60">
            Esperando {otherName} aceitar · o convite vale 10 minutos
          </p>
        </div>
      </div>
    </div>,
    document.body,
  );
}
