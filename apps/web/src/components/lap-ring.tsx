"use client";

import { useEffect, useId, useState, type CSSProperties, type ReactNode } from "react";

import { LOGO_DOT, LOGO_DOT_COLOR, LOGO_PATH, WORDMARK } from "@/lib/brand";
import { wordmarkFont } from "@/lib/fonts";
import { cn } from "@/lib/utils";

/** Uma volta completa no círculo. */
export const LAP_SECONDS = 40 * 60;

const SIZE = 1000;
const STROKE = 34;
const RADIUS = SIZE / 2 - STROKE - 28;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;
const TICK_OUTER = SIZE / 2 - 6;

/** Arredonda para o servidor e o navegador escreverem o mesmo número. */
const round2 = (value: number) => Math.round(value * 100) / 100;

/** Marcas de minuto, as de 5 em 5 maiores; calculadas uma vez só. */
const TICKS = Array.from({ length: 40 }, (_, minute) => {
  const angle = (minute / 40) * 2 * Math.PI;
  const major = minute % 5 === 0;
  const inner = TICK_OUTER - (major ? 22 : 10);
  return {
    minute,
    major,
    x1: round2(SIZE / 2 + Math.cos(angle) * inner),
    y1: round2(SIZE / 2 + Math.sin(angle) * inner),
    x2: round2(SIZE / 2 + Math.cos(angle) * TICK_OUTER),
    y2: round2(SIZE / 2 + Math.sin(angle) * TICK_OUTER),
  };
});

/** Escurece `color` conforme a volta, até um limite para o anel não sumir no fundo. */
function shade(color: string, lap: number): string {
  const darken = Math.min(lap * 14, 70);
  return darken === 0 ? color : `color-mix(in oklab, ${color}, black ${darken}%)`;
}

/** Cores do anel definidas por tema em globals.css (`--timer-ring` e `--timer-ring-2`). */
const RING_START = "var(--timer-ring, var(--color-brand-500))";
const RING_END = "var(--timer-ring-2, var(--timer-ring, var(--color-brand-500)))";

/**
 * Cor da volta `lap` (0 = primeira): a cor do cronômetro no tema, cada volta
 * concluída puxando mais para o preto.
 */
export function lapColor(lap: number): string {
  return shade(RING_START, lap);
}

export function formatClock(totalSeconds: number): string {
  const s = Math.max(0, Math.floor(totalSeconds));
  const hours = Math.floor(s / 3600);
  const mm = String(Math.floor((s % 3600) / 60)).padStart(2, "0");
  const ss = String(s % 60).padStart(2, "0");
  return hours > 0 ? `${hours}:${mm}:${ss}` : `${mm}:${ss}`;
}

/**
 * O servidor e o navegador leem o relógio em instantes diferentes: o que
 * depende da hora só aparece depois de montar, para a hidratação bater.
 */
export function useMounted(): boolean {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  return mounted;
}

/**
 * Anel de estudo: cada volta são 40 minutos; ao completar, recomeça do topo e
 * a cor escurece. O centro (`children`) pode usar unidades `cqw` para crescer
 * junto com o anel, então o número nunca encosta na borda.
 */
export function LapRing({
  elapsed,
  running,
  paused = false,
  hidden = false,
  onDark = false,
  goalSeconds = 0,
  className,
  style,
  children,
}: {
  /** segundos estudados na sessão */
  elapsed: number;
  /** há sessão: mostra a ponta do arco */
  running: boolean;
  paused?: boolean;
  /** esconde o arco e o centro (antes de montar no navegador) */
  hidden?: boolean;
  /** sobre fundo sempre escuro (card do painel) */
  onDark?: boolean;
  /**
   * Meta da sessão em segundos: o arco começa cheio e vai sendo comido até
   * zerar. Depois da meta, volta às voltas de 40 min (já mais escuras).
   */
  goalSeconds?: number;
  className?: string;
  style?: CSSProperties;
  children?: ReactNode;
}) {
  const beforeGoal = goalSeconds > 0 && elapsed < goalSeconds;
  const overtime = goalSeconds > 0 ? Math.max(0, elapsed - goalSeconds) : elapsed;
  const lap = beforeGoal
    ? 0
    : Math.floor(overtime / LAP_SECONDS) + (goalSeconds > 0 ? 1 : 0);
  const progress = beforeGoal
    ? 1 - elapsed / goalSeconds
    : (overtime % LAP_SECONDS) / LAP_SECONDS;
  const current = lapColor(lap);
  const currentEnd = shade(RING_END, lap);
  const gradientId = `anel-${useId().replace(/:/g, "")}`;
  const offset = CIRCUMFERENCE * (1 - progress);
  const tipAngle = progress * 2 * Math.PI;

  return (
    <div
      className={cn("relative aspect-square [container-type:inline-size]", className)}
      style={style}
    >
      <svg viewBox={`0 0 ${SIZE} ${SIZE}`} className="size-full -rotate-90" aria-hidden>
        {/*
          com o -90°, o eixo y do SVG vira o horizontal da tela: o arco começa
          à direita na cor inicial do tema e termina à esquerda na final
        */}
        <defs>
          <linearGradient id={gradientId} gradientUnits="userSpaceOnUse" x1={0} y1={SIZE} x2={0} y2={0}>
            <stop offset="0%" style={{ stopColor: current, transition: "stop-color 0.6s ease" }} />
            <stop offset="100%" style={{ stopColor: currentEnd, transition: "stop-color 0.6s ease" }} />
          </linearGradient>
        </defs>
        {TICKS.map((tick) => (
          <line
            key={tick.minute}
            x1={tick.x1}
            y1={tick.y1}
            x2={tick.x2}
            y2={tick.y2}
            strokeWidth={tick.major ? 5 : 3}
            strokeLinecap="round"
            className={
              onDark
                ? tick.major
                  ? "stroke-white/45"
                  : "stroke-white/20"
                : tick.major
                  ? "stroke-ink-400"
                  : "stroke-ink-300"
            }
          />
        ))}

        {/* trilho: vazio na primeira volta, depois a cor da volta anterior */}
        <circle
          cx={SIZE / 2}
          cy={SIZE / 2}
          r={RADIUS}
          fill="none"
          strokeWidth={STROKE}
          // parado ou na primeira volta, o trilho já mostra as cores do tema, bem de leve
          style={
            lap === 0
              ? { stroke: `url(#${gradientId})`, opacity: onDark ? 0.28 : 0.22 }
              : { stroke: lapColor(lap - 1), opacity: 0.3 }
          }
        />

        {/* volta atual; a key nova a cada volta evita o anel "voltar" animado */}
        <circle
          key={lap}
          cx={SIZE / 2}
          cy={SIZE / 2}
          r={RADIUS}
          fill="none"
          strokeWidth={STROKE}
          strokeLinecap="round"
          strokeDasharray={CIRCUMFERENCE}
          strokeDashoffset={offset}
          style={{
            stroke: `url(#${gradientId})`,
            opacity: hidden || !running ? 0 : paused ? 0.45 : 1,
            filter: `drop-shadow(0 0 18px ${current})`,
            transition: "stroke-dashoffset 1s linear, opacity 0.3s ease",
          }}
        />

        {/* ponta do arco: onde o tempo está agora */}
        {running && !hidden ? (
          <circle
            key={`ponta-${lap}`}
            cx={round2(SIZE / 2 + Math.cos(tipAngle) * RADIUS)}
            cy={round2(SIZE / 2 + Math.sin(tipAngle) * RADIUS)}
            r={STROKE * 0.42}
            className="fill-white"
            style={{
              opacity: paused ? 0.5 : 0.95,
              filter: `drop-shadow(0 0 10px ${currentEnd})`,
              transition: "cx 1s linear, cy 1s linear, opacity 0.3s ease",
            }}
          />
        ) : null}
      </svg>

      <div
        className={cn(
          "absolute inset-0 flex flex-col items-center justify-center px-[14cqw] text-center transition-opacity",
          hidden && "opacity-0",
        )}
      >
        {/* a marca no centro: aparece em quem gravar ou printar o relógio */}
        <span
          className={cn(
            "mb-[3cqw] flex items-center gap-[1.5cqw]",
            onDark ? "text-white/85" : "text-ink-800",
          )}
        >
          <svg
            viewBox="0 0 100 100"
            fill="currentColor"
            className="size-[6.5cqw] shrink-0 text-brand-500"
            aria-hidden
          >
            <path d={LOGO_PATH} />
            <circle {...LOGO_DOT} fill={LOGO_DOT_COLOR} />
          </svg>
          <span
            className={cn(
              wordmarkFont.className,
              "text-[6cqw] leading-none tracking-tight",
            )}
          >
            {WORDMARK}
          </span>
        </span>
        {children}
      </div>
    </div>
  );
}

/** Uma bolinha por volta concluída, cada uma no seu tom. */
export function LapDots({ laps, className }: { laps: number; className?: string }) {
  if (laps <= 0) return null;
  return (
    <div
      className={cn("flex h-3 items-center gap-2", className)}
      aria-label={`${laps} volta(s) concluída(s)`}
    >
      {Array.from({ length: Math.min(laps, 12) }, (_, index) => (
        <span
          key={index}
          className="size-3 rounded-full ring-1 ring-black/10"
          style={{
            background: `linear-gradient(135deg, ${lapColor(index)}, ${shade(RING_END, index)})`,
          }}
          title={`Volta ${index + 1} concluída`}
        />
      ))}
      {laps > 12 ? <span className="text-xs font-medium opacity-70">+{laps - 12}</span> : null}
    </div>
  );
}
