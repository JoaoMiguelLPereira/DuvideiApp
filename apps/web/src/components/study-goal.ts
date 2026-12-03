"use client";

import { useCallback, useEffect, useState } from "react";

/** Metas que dá para escolher antes de começar, em minutos (0 = sem meta). */
export const GOAL_OPTIONS = [0, 25, 40, 50, 60, 90, 120] as const;
export const DEFAULT_GOAL_MINUTES = 40;

const STORAGE_KEY = "meta-estudo";
const CHANGE_EVENT = "meta-estudo-mudou";

function readGoal(): number {
  try {
    const value = Number(localStorage.getItem(STORAGE_KEY));
    return Number.isFinite(value) && value > 0 ? value : 0;
  } catch {
    return 0;
  }
}

/** Grava a meta da sessão que vai começar (0 apaga). */
export function saveStudyGoal(minutes: number) {
  try {
    if (minutes > 0) localStorage.setItem(STORAGE_KEY, String(minutes));
    else localStorage.removeItem(STORAGE_KEY);
  } catch {
    // sem armazenamento (aba anônima bloqueada): fica sem meta
  }
  window.dispatchEvent(new Event(CHANGE_EVENT));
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
