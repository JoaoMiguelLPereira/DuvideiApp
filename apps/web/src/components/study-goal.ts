"use client";

import { useCallback, useEffect, useState } from "react";

/** Atalhos de tempo alvo para escolher antes de começar, em minutos (0 = sem alvo). */
export const GOAL_OPTIONS = [0, 25, 40, 50, 60, 90, 120] as const;
export const DEFAULT_GOAL_MINUTES = 40;
/** Mesmo teto de uma sessão no servidor (8h). */
export const MAX_GOAL_MINUTES = 8 * 60;

const STORAGE_KEY = "meta-estudo";
const PREFERRED_KEY = "meta-estudo-preferida";
const CHANGE_EVENT = "meta-estudo-mudou";

export function clampGoalMinutes(minutes: number): number {
  if (!Number.isFinite(minutes) || minutes <= 0) return 0;
  return Math.min(MAX_GOAL_MINUTES, Math.round(minutes));
}

function readGoal(): number {
  try {
    return clampGoalMinutes(Number(localStorage.getItem(STORAGE_KEY)));
  } catch {
    return 0;
  }
}

function readPreferredGoal(): number {
  try {
    const raw = localStorage.getItem(PREFERRED_KEY);
    if (raw === null) return DEFAULT_GOAL_MINUTES;
    return clampGoalMinutes(Number(raw));
  } catch {
    return DEFAULT_GOAL_MINUTES;
  }
}

function savePreferredGoal(minutes: number) {
  try {
    localStorage.setItem(PREFERRED_KEY, String(clampGoalMinutes(minutes)));
  } catch {
    // sem armazenamento
  }
}

/** Grava a meta da sessão que vai começar (0 apaga). */
export function saveStudyGoal(minutes: number) {
  const clamped = clampGoalMinutes(minutes);
  try {
    if (clamped > 0) localStorage.setItem(STORAGE_KEY, String(clamped));
    else localStorage.removeItem(STORAGE_KEY);
  } catch {
    // sem armazenamento (aba anônima bloqueada): fica sem meta
  }
  window.dispatchEvent(new Event(CHANGE_EVENT));
}

/** Tempo alvo preferido pelo usuário antes de iniciar a sessão. */
export function usePreferredStudyGoal() {
  const [goalChoice, setGoalChoiceState] = useState<number>(DEFAULT_GOAL_MINUTES);

  useEffect(() => {
    setGoalChoiceState(readPreferredGoal());
  }, []);

  const setGoalChoice = useCallback((minutes: number) => {
    const clamped = clampGoalMinutes(minutes);
    setGoalChoiceState(clamped);
    savePreferredGoal(clamped);
  }, []);

  return [goalChoice, setGoalChoice] as const;
}

/**
 * Meta de tempo da sessão em andamento, em minutos (0 = sem meta). Fica no
 * navegador: o painel, a tela cheia e o cronômetro flutuante leem a mesma.
 * Quando a sessão acaba, a meta é apagada.
 */
export function useStudyGoal(hasSession: boolean, mounted: boolean): number {
  const [goal, setGoal] = useState(0);

  const sync = useCallback(() => setGoal(readGoal()), []);

  useEffect(() => {
    sync();
    window.addEventListener(CHANGE_EVENT, sync);
    window.addEventListener("storage", sync);
    return () => {
      window.removeEventListener(CHANGE_EVENT, sync);
      window.removeEventListener("storage", sync);
    };
  }, [sync]);

  useEffect(() => {
    if (mounted && !hasSession && readGoal() > 0) saveStudyGoal(0);
  }, [mounted, hasSession]);

  return hasSession ? goal : 0;
}

export function formatGoal(minutes: number): string {
  if (minutes < 60) return `${minutes} min`;
  const hours = Math.floor(minutes / 60);
  const rest = minutes % 60;
  return rest ? `${hours}h${String(rest).padStart(2, "0")}` : `${hours}h`;
}
