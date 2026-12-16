"use client";

import { useState } from "react";

import {
  GOAL_OPTIONS,
  MAX_GOAL_MINUTES,
  clampGoalMinutes,
  formatGoal,
} from "@/components/study-goal";
import { cn } from "@/lib/utils";

const STEP_MINUTES = 5;

type EditingState = {
  field: "hours" | "minutes";
  draft: string;
  /** Outro componente (horas ou minutos) no momento em que o campo ganhou foco. */
  base: number;
};

/**
 * Seletor de tempo alvo: atalhos rápidos + entrada livre em horas e minutos
 * (de 1 min até 8h, ou 0 para estudar sem tempo alvo).
 */
export function StudyGoalPicker({
  value,
  onChange,
  dark = false,
}: {
  value: number;
  onChange: (minutes: number) => void;
  /** Para usar sobre fundo escuro (card do painel). */
  dark?: boolean;
}) {
  const [editing, setEditing] = useState<EditingState | null>(null);

  const hours = Math.floor(value / 60);
  const minutes = value % 60;

  const hoursDisplay =
    editing?.field === "hours" ? editing.draft : String(hours);
  const minutesDisplay =
    editing?.field === "minutes" ? editing.draft : String(minutes);

  function selectPreset(preset: number) {
    setEditing(null);
    onChange(clampGoalMinutes(preset));
  }

  function stepBy(delta: number) {
    setEditing(null);
    onChange(clampGoalMinutes(value + delta));
  }

  return (
    <div
      role="group"
      aria-label="Tempo alvo"
      className={cn(
        "space-y-2 rounded-2xl border p-3",
        dark
          ? "border-white/15 bg-white/5 text-white"
          : "border-ink-200 bg-surface/80 text-ink-900 shadow-sm",
      )}
    >
      <div className="flex items-center justify-between gap-2 text-xs">
        <span
          className={cn(
            "font-medium",
            dark ? "text-white/75" : "text-ink-600",
          )}
        >
          Tempo alvo
        </span>
        <span
          className={cn(
            "font-mono font-semibold tabular-nums",
            dark ? "text-white" : "text-ink-900",
          )}
        >
          {value > 0 ? formatGoal(value) : "Sem alvo"}
        </span>
      </div>

      <div className="flex flex-wrap gap-1.5">
        {GOAL_OPTIONS.map((option) => {
          const selected = value === option;
          return (
            <button
              key={option}
              type="button"
              aria-pressed={selected}
              onClick={() => selectPreset(option)}
              className={cn(
                "cursor-pointer rounded-full px-2.5 py-1 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500",
                selected
                  ? dark
                    ? "bg-white/25 text-white ring-1 ring-white/50"
                    : "bg-brand-600 text-white"
                  : dark
                    ? "bg-white/10 text-white/75 hover:bg-white/15 hover:text-white"
                    : "bg-ink-100 text-ink-700 hover:bg-ink-200/70 hover:text-ink-900",
              )}
            >
              {option === 0 ? "Sem alvo" : formatGoal(option)}
            </button>
          );
        })}
      </div>

      <div className="flex items-center gap-1.5 pt-0.5">
        <button
          type="button"
          aria-label={`Diminuir ${STEP_MINUTES} minutos`}
          disabled={value <= 0}
          onClick={() => stepBy(-STEP_MINUTES)}
          className={cn(
            "flex h-9 w-10 shrink-0 cursor-pointer items-center justify-center rounded-xl text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 disabled:pointer-events-none disabled:opacity-40",
            dark
              ? "border border-white/15 bg-white/10 text-white hover:bg-white/15"
              : "border border-ink-200 bg-surface text-ink-700 hover:bg-ink-100",
          )}
        >
          -{STEP_MINUTES}
        </button>

        <div
          className={cn(
            "flex h-9 min-w-0 flex-1 items-center justify-center gap-1.5 rounded-xl border px-2 text-sm",
            dark
              ? "border-white/15 bg-white/10 text-white"
              : "border-ink-200 bg-surface text-ink-900",
          )}
        >
          <label className="flex items-center gap-1">
            <input
              type="text"
              inputMode="numeric"
              aria-label="Horas do tempo alvo"
              maxLength={1}
              value={hoursDisplay}
              onFocus={(event) => {
                setEditing({
                  field: "hours",
                  draft: String(hours),
                  base: minutes,
                });
                event.currentTarget.select();
              }}
              onChange={(event) => {
                const raw = event.target.value.replace(/\D/g, "");
                const base = editing?.field === "hours" ? editing.base : minutes;
                setEditing({ field: "hours", draft: raw, base });
                const h = raw === "" ? 0 : Number(raw);
                onChange(clampGoalMinutes(h * 60 + base));
              }}
              onBlur={() => setEditing(null)}
              className="w-6 bg-transparent text-center font-mono text-sm font-semibold tabular-nums focus:outline-none"
            />
            <span
              className={cn(
                "text-xs",
                dark ? "text-white/60" : "text-ink-500",
              )}
            >
              h
            </span>
          </label>

          <span
            aria-hidden
            className={cn("text-xs", dark ? "text-white/35" : "text-ink-300")}
          >
            :
          </span>

          <label className="flex items-center gap-1">
            <input
              type="text"
              inputMode="numeric"
              aria-label="Minutos do tempo alvo"
              maxLength={3}
              value={minutesDisplay}
              onFocus={(event) => {
                setEditing({
                  field: "minutes",
                  draft: String(minutes),
                  base: hours,
                });
                event.currentTarget.select();
              }}
              onChange={(event) => {
                const raw = event.target.value.replace(/\D/g, "");
                const base = editing?.field === "minutes" ? editing.base : hours;
                setEditing({ field: "minutes", draft: raw, base });
                const m = raw === "" ? 0 : Number(raw);
                onChange(clampGoalMinutes(base * 60 + m));
              }}
              onBlur={() => setEditing(null)}
              className="w-8 bg-transparent text-center font-mono text-sm font-semibold tabular-nums focus:outline-none"
            />
            <span
              className={cn(
                "text-xs",
                dark ? "text-white/60" : "text-ink-500",
              )}
            >
              min
            </span>
          </label>
        </div>

        <button
          type="button"
          aria-label={`Aumentar ${STEP_MINUTES} minutos`}
          disabled={value >= MAX_GOAL_MINUTES}
          onClick={() => stepBy(STEP_MINUTES)}
          className={cn(
            "flex h-9 w-10 shrink-0 cursor-pointer items-center justify-center rounded-xl text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 disabled:pointer-events-none disabled:opacity-40",
            dark
              ? "border border-white/15 bg-white/10 text-white hover:bg-white/15"
              : "border border-ink-200 bg-surface text-ink-700 hover:bg-ink-100",
          )}
        >
          +{STEP_MINUTES}
        </button>
      </div>
    </div>
  );
}
