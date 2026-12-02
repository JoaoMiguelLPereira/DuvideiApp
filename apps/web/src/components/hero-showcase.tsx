"use client";

import { useState } from "react";

import { cn } from "@/lib/utils";

type PeriodKey = "semana" | "mes" | "ano";

const PERIODS: Record<
  PeriodKey,
  {
    label: string;
    total: string;
    delta: string;
    peakLabel: string;
    peakX: number;
    peakY: number;
    path: string;
    areaPath: string;
    axis: string[];
    items: { name: string; hours: string; progress: number; tone: "brand" | "accent" }[];
  }
> = {
  semana: {
    label: "Semana",
    total: "18h 40m",
    delta: "+2h 15m",
    peakLabel: "3h 40m",
    peakX: 210,
    peakY: 36,
    path: "M 12 88 C 46 84, 62 62, 92 68 C 122 74, 146 92, 174 58 C 190 38, 200 36, 210 36 C 222 36, 236 72, 260 66 C 282 60, 296 44, 316 48",
    areaPath:
      "M 192 98 L 198 48 C 204 38, 207 36, 210 36 C 213 36, 216 38, 222 48 L 228 98 Z",
    axis: ["Seg", "Ter", "Qua", "Qui", "Sex", "Hoje"],
    items: [
      { name: "Cálculo 1 · Integrais", hours: "9h 20m", progress: 74, tone: "brand" },
      { name: "Física 1 · Dinâmica", hours: "5h 45m", progress: 48, tone: "accent" },
    ],
  },
  mes: {
    label: "Mês",
    total: "74h 10m",
    delta: "+11h 30m",
    peakLabel: "4h 50m",
    peakX: 162,
    peakY: 30,
    path: "M 12 84 C 42 78, 68 88, 96 64 C 122 42, 142 30, 162 30 C 182 30, 204 72, 232 62 C 260 52, 286 38, 316 34",
    areaPath:
      "M 144 98 L 150 42 C 156 32, 159 30, 162 30 C 165 30, 168 32, 174 42 L 180 98 Z",
    axis: ["Sem 1", "Sem 2", "Sem 3", "Sem 4", "Meta", "Atual"],
    items: [
      { name: "Cálculo 1 · Provas UFRJ", hours: "34h 15m", progress: 84, tone: "brand" },
      { name: "Álgebra Linear", hours: "22h 40m", progress: 62, tone: "accent" },
    ],
  },
  ano: {
    label: "Ano",
    total: "412h 00m",
    delta: "48 dias seguidos",
    peakLabel: "32h / sem",
    peakX: 256,
    peakY: 28,
    path: "M 12 90 C 48 86, 78 72, 114 70 C 150 68, 178 46, 210 52 C 232 56, 244 28, 256 28 C 270 28, 290 48, 316 40",
    areaPath:
      "M 238 98 L 244 40 C 250 30, 253 28, 256 28 C 259 28, 262 30, 268 40 L 274 98 Z",
    axis: ["Mar", "Mai", "Jul", "Set", "Nov", "Hoje"],
    items: [
      { name: "Ciclo Básico Engenharia", hours: "268h 30m", progress: 88, tone: "brand" },
      { name: "Revisões em Flashcards", hours: "143h 30m", progress: 65, tone: "accent" },
    ],
  },
};

/**
 * Painel visual interativo da página inicial inspirado na estética coral + cobalto
 * sobre superfície obsidiana e alabastro.
 */
export function HeroShowcase() {
  const [period, setPeriod] = useState<PeriodKey>("semana");
  const current = PERIODS[period];

  return (
    <div className="relative mx-auto w-full max-w-lg overflow-hidden rounded-[2rem] border border-ink-200/80 bg-surface shadow-xl">
      {/* Cabeçalho atmosférico superior com o orbe cobalto/coral */}
      <div className="relative overflow-hidden bg-panel px-5 pt-5 pb-6 text-white sm:px-6">
        <div
          aria-hidden
          className="fokar-orb pointer-events-none absolute -top-14 -right-10 size-60 rounded-full opacity-90 blur-xl"
        />
        <svg
          aria-hidden
          viewBox="0 0 360 180"
          className="pointer-events-none absolute inset-0 h-full w-full opacity-35"
          fill="none"
        >
          <path
            d="M-20 140 C 80 10, 220 190, 380 40"
            stroke="white"
            strokeWidth="0.9"
          />
          <path
            d="M40 -10 C 130 130, 240 20, 350 175"
            stroke="white"
            strokeWidth="0.7"
          />
        </svg>

        <div className="relative z-10 flex items-center justify-between gap-3">
          <div>
            <p className="text-xs font-medium text-white/70">Ritmo de estudo</p>
            <p className="mt-0.5 font-mono text-2xl font-semibold tabular-nums tracking-tight sm:text-3xl">
              {current.total}
            </p>
          </div>
          <span className="rounded-full bg-white/15 px-3 py-1 font-mono text-xs font-medium text-white backdrop-blur-sm">
            {current.delta}
          </span>
        </div>

        {/* Três blocos de ação rápida inspirados na estética do app */}
        <div className="relative z-10 mt-5 grid grid-cols-3 gap-2.5">
          <div className="rounded-2xl bg-brand-600 px-3 py-3 text-white shadow-sm">
            <svg
              viewBox="0 0 24 24"
              className="size-4"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              aria-hidden
            >
              <circle cx="12" cy="13" r="7.5" />
              <path d="M12 9.5V13l2.2 1.8M10 2.5h4" />
            </svg>
            <p className="mt-2 text-xs font-semibold">Cronômetro</p>
          </div>
          <div className="rounded-2xl bg-accent-500 px-3 py-3 text-white shadow-sm">
            <svg
              viewBox="0 0 24 24"
              className="size-4"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden
            >
              <rect x="3" y="7" width="14" height="13" rx="2" />
              <path d="M7 4h12a2 2 0 0 1 2 2v10" />
            </svg>
            <p className="mt-2 text-xs font-semibold">Flashcards</p>
          </div>
          <div className="rounded-2xl bg-white px-3 py-3 text-[#15161a] shadow-sm">
            <svg
              viewBox="0 0 24 24"
              className="size-4"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden
            >
              <path d="M5 4h11a3 3 0 0 1 3 3v13H8a3 3 0 0 1-3-3z" />
              <path d="M5 17a3 3 0 0 1 3-3h11" />
            </svg>
            <p className="mt-2 text-xs font-semibold">Provas</p>
          </div>
        </div>
      </div>

      {/* Área clara com seletor segmentado e curva de evolução */}
      <div className="fokar-aura-bg px-5 pt-5 pb-4 sm:px-6">
        <div
          role="tablist"
          aria-label="Período de exemplo"
          className="grid grid-cols-3 rounded-full border border-ink-300/70 bg-surface/75 p-1 backdrop-blur-sm"
        >
          {(["semana", "mes", "ano"] as const).map((key) => {
            const active = period === key;
            return (
              <button
                key={key}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setPeriod(key)}
                className={cn(
                  "rounded-full py-1.5 text-xs font-semibold transition-colors",
                  active
                    ? "bg-ink-900 text-ink-50 shadow-sm"
                    : "text-ink-600 hover:text-ink-900",
                )}
              >
                {PERIODS[key].label}
              </button>
            );
          })}
        </div>

        <div className="relative mt-4">
          <svg
            viewBox="0 0 328 110"
            className="h-28 w-full overflow-visible"
            aria-hidden
          >
            <defs>
              <linearGradient id="fokarPeakFill" x1="0" x2="0" y1="0" y2="1">
                <stop offset="0%" stopColor="var(--color-accent-500)" stopOpacity="0.65" />
                <stop offset="100%" stopColor="var(--color-accent-500)" stopOpacity="0" />
              </linearGradient>
            </defs>
            <path d={current.areaPath} fill="url(#fokarPeakFill)" />
            <path
              d={current.path}
              fill="none"
              stroke="var(--color-ink-900)"
              strokeWidth="2"
              strokeLinecap="round"
            />
            <circle
              cx={current.peakX}
              cy={current.peakY}
              r="4.5"
              fill="var(--color-ink-900)"
              stroke="var(--color-surface)"
              strokeWidth="2"
            />
            <g
              transform={`translate(${Math.min(Math.max(current.peakX - 38, 8), 240)}, ${Math.max(current.peakY - 28, 0)})`}
            >
              <rect
                width="76"
                height="20"
                rx="10"
                fill="var(--color-ink-900)"
              />
              <text
                x="38"
                y="13.5"
                textAnchor="middle"
                fill="var(--color-ink-50)"
                fontSize="10"
                fontWeight="600"
              >
                {current.peakLabel}
              </text>
            </g>
          </svg>
          <div className="mt-1 flex justify-between px-1 text-[11px] font-medium text-ink-500">
            {current.axis.map((tick) => (
              <span key={tick}>{tick}</span>
            ))}
          </div>
        </div>
      </div>

      {/* Resumo por matéria no rodapé escuro */}
      <div className="bg-panel px-5 py-4 text-white sm:px-6">
        <p className="text-[11px] font-semibold uppercase tracking-wider text-white/55">
          Em foco
        </p>
        <ul className="mt-3 space-y-3">
          {current.items.map((item) => (
            <li key={item.name} className="space-y-1.5">
              <div className="flex items-center justify-between gap-3 text-xs">
                <span className="truncate font-medium text-white/90">
                  {item.name}
                </span>
                <span className="shrink-0 font-mono tabular-nums text-white/75">
                  {item.hours}
                </span>
              </div>
              <div className="h-1.5 overflow-hidden rounded-full bg-white/10">
                <div
                  className={cn(
                    "h-full rounded-full transition-[width] duration-300",
                    item.tone === "brand" ? "bg-brand-500" : "bg-accent-500",
                  )}
                  style={{ width: `${item.progress}%` }}
                />
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
