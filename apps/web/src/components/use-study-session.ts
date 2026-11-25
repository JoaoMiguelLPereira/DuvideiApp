"use client";

import { useRouter } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";

import { POMODORO, elapsedSeconds } from "@respondeaki/core";

import { announceTimerChange } from "@/lib/timer-channel";

export type ActiveSession = {
  id: string;
  status: "RUNNING" | "PAUSED";
  mode: "FREE" | "POMODORO";
  startedAt: string;
  pausedSeconds: number;
  pausedAt: string | null;
  subjectId: string | null;
};

export type Phase = "focus" | "shortBreak" | "longBreak";

export const PHASE_LABEL: Record<Phase, string> = {
  focus: "Foco",
  shortBreak: "Pausa curta",
  longBreak: "Pausa longa",
};

export function phaseDurationMs(phase: Phase): number {
  const seconds =
    phase === "focus"
      ? POMODORO.focus
      : phase === "shortBreak"
        ? POMODORO.shortBreak
        : POMODORO.longBreak;
  return seconds * 1000;
}

export type StartSessionInput = {
  subjectId: string | null;
  mode: "FREE" | "POMODORO";
  visibility: "PRIVATE" | "PUBLIC";
};

export type SubjectOption = { id: string; name: string };

/**
 * Estado e ações do cronômetro de estudo, compartilhados entre o card do
 * painel e a página dedicada. A duração é sempre calculada no servidor; o
 * Pomodoro gerencia a fase (foco/pausa) no cliente e sincroniza via
 * pause/resume na sessão.
 */
export function useStudySession(active: ActiveSession | null) {
  const router = useRouter();
  const [now, setNow] = useState(() => Date.now());
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [phase, setPhase] = useState<Phase>("focus");
  const [phaseEndsAt, setPhaseEndsAt] = useState(0);
  const [completedFocus, setCompletedFocus] = useState(0);
  const transitioningRef = useRef(false);

  const isPomodoro = active?.mode === "POMODORO";

  useEffect(() => {
    if (!active || active.mode !== "POMODORO") return;

    try {
      const raw = localStorage.getItem(`pomodoro:${active.id}`);
      if (raw) {
        const saved = JSON.parse(raw) as {
          phase: Phase;
          phaseEndsAt: number;
          completedFocus: number;
        };
        if (saved.phase && saved.phaseEndsAt) {
          setPhase(saved.phase);
          setPhaseEndsAt(saved.phaseEndsAt);
          setCompletedFocus(saved.completedFocus ?? 0);
          return;
        }
      }
    } catch {
      // localStorage indisponível
    }

    const initial: Phase = active.status === "RUNNING" ? "focus" : "shortBreak";
    setPhase(initial);
    setPhaseEndsAt(Date.now() + phaseDurationMs(initial));
    setCompletedFocus(0);
  }, [active]);

  useEffect(() => {
    // antes de ler a fase salva, não há o que gravar
    if (!active || active.mode !== "POMODORO" || phaseEndsAt === 0) return;
    try {
      localStorage.setItem(
        `pomodoro:${active.id}`,
        JSON.stringify({ phase, phaseEndsAt, completedFocus }),
      );
    } catch {
      // ignora
    }
  }, [active, phase, phaseEndsAt, completedFocus]);

  const seconds = useMemo(() => {
    if (!active) return 0;
    return elapsedSeconds(
      {
        startedAt: new Date(active.startedAt),
        pausedSeconds: active.pausedSeconds,
        pausedAt: active.pausedAt ? new Date(active.pausedAt) : null,
        status: active.status,
      },
      new Date(now),
    );
  }, [active, now]);

  const remainingSeconds = Math.max(0, Math.floor((phaseEndsAt - now) / 1000));

  async function requestAction(
    action: "pause" | "resume" | "finish",
  ): Promise<boolean> {
    if (!active) return false;

    setPending(true);
    setError(null);

    try {
      const response = await fetch(`/api/study-sessions/${active.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action }),
      });
      const payload = (await response.json().catch(() => null)) as {
        error?: string;
      } | null;

      if (!response.ok) {
        throw new Error(payload?.error ?? "Não foi possível atualizar a sessão.");
      }

      router.refresh();
      announceTimerChange();
      return true;
    } catch (requestError) {
      setError(
        requestError instanceof Error
          ? requestError.message
          : "Erro inesperado.",
      );
      return false;
    } finally {
      setPending(false);
    }
  }

  async function advance() {
    if (!active || transitioningRef.current) return;
    transitioningRef.current = true;

    try {
      if (phase === "focus") {
        const nextCompleted = completedFocus + 1;
        const next: Phase =
          nextCompleted % POMODORO.cyclesBeforeLongBreak === 0
            ? "longBreak"
            : "shortBreak";
        setCompletedFocus(nextCompleted);
        setPhase(next);
        setPhaseEndsAt(Date.now() + phaseDurationMs(next));
        await requestAction("pause");
      } else {
        setPhase("focus");
        setPhaseEndsAt(Date.now() + phaseDurationMs("focus"));
        await requestAction("resume");
      }
    } finally {
      transitioningRef.current = false;
    }
  }

  async function startSession(input: StartSessionInput): Promise<boolean> {
    setPending(true);
    setError(null);

    try {
      const response = await fetch("/api/study-sessions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          subjectId: input.subjectId,
          mode: input.mode,
          visibility: input.visibility,
        }),
      });
      const payload = (await response.json().catch(() => null)) as {
        error?: string;
      } | null;

      if (!response.ok) {
        throw new Error(payload?.error ?? "Não foi possível iniciar a sessão.");
      }

      router.refresh();
      announceTimerChange();
      return true;
    } catch (requestError) {
      setError(
        requestError instanceof Error
          ? requestError.message
          : "Erro inesperado.",
      );
      return false;
    } finally {
      setPending(false);
    }
  }

  async function finish(): Promise<boolean> {
    if (!active) return false;
    try {
      localStorage.removeItem(`pomodoro:${active.id}`);
    } catch {
      // ignora
    }
    return requestAction("finish");
  }

  useEffect(() => {
    if (!active) return;

    const interval = setInterval(() => {
      const current = Date.now();
      setNow(current);

      if (
        isPomodoro &&
        phaseEndsAt > 0 &&
        current >= phaseEndsAt &&
        !transitioningRef.current
      ) {
        void advance();
      }
    }, 500);

    return () => clearInterval(interval);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [active, isPomodoro, phaseEndsAt, phase, completedFocus]);

  return {
    now,
    pending,
    error,
    isPomodoro,
    phase,
    completedFocus,
    seconds,
    remainingSeconds,
    startSession,
    pause: () => requestAction("pause"),
    resume: () => requestAction("resume"),
    finish,
    advance,
  };
}
