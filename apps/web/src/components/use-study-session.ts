"use client";

import { useRouter } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";

import { POMODORO, elapsedSeconds } from "@respondeaki/core";

import { hapticLight, hapticMedium, hapticSuccess } from "@/lib/haptics";
import { announceTimerChange } from "@/lib/timer-channel";
import { celebrate } from "@/components/foca-celebration";

export type ActiveSession = {
  id: string;
  status: "RUNNING" | "PAUSED";
  mode: "FREE" | "POMODORO";
  startedAt: string;
  pausedSeconds: number;
  pausedAt: string | null;
  subjectId: string | null;
  /** "o que eu aprendi", opcional */
  note?: string | null;
};

export type Phase = "focus" | "shortBreak" | "longBreak";

/** Id da sessão enquanto o servidor ainda não respondeu ao "Iniciar". */
const PENDING_ID = "iniciando";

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
  // as ações já mudam a tela no clique: nada fica esperando o servidor
  const pending = false;
  const [error, setError] = useState<string | null>(null);
  const [phase, setPhase] = useState<Phase>("focus");
  const [phaseEndsAt, setPhaseEndsAt] = useState(0);
  const [completedFocus, setCompletedFocus] = useState(0);
  const transitioningRef = useRef(false);
  // iniciar, pausar, retomar e finalizar mudam o relógio na hora; o servidor
  // confirma depois. `session: null` é "acabou de finalizar".
  const [optimistic, setOptimistic] = useState<{
    from: ActiveSession | null;
    session: ActiveSession | null;
  } | null>(null);
  const inFlightRef = useRef(false);
  // vale só enquanto a página não traz a sessão atualizada do servidor
  const session =
    optimistic && optimistic.from === active ? optimistic.session : active;

  const isPomodoro = session?.mode === "POMODORO";
  const sessionId = session?.id ?? null;

  useEffect(() => {
    // o id provisório do início vira o de verdade logo depois: espera por ele
    if (!session || session.mode !== "POMODORO" || session.id === PENDING_ID) {
      return;
    }

    try {
      const raw = localStorage.getItem(`pomodoro:${session.id}`);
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

    const initial: Phase = session.status === "RUNNING" ? "focus" : "shortBreak";
    setPhase(initial);
    setPhaseEndsAt(Date.now() + phaseDurationMs(initial));
    setCompletedFocus(0);
    // só quando muda a sessão, não a cada pausa
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [sessionId, isPomodoro]);

  useEffect(() => {
    // antes de ler a fase salva, não há o que gravar
    if (!isPomodoro || !sessionId || sessionId === PENDING_ID || phaseEndsAt === 0) {
      return;
    }
    try {
      localStorage.setItem(
        `pomodoro:${sessionId}`,
        JSON.stringify({ phase, phaseEndsAt, completedFocus }),
      );
    } catch {
      // ignora
    }
  }, [sessionId, isPomodoro, phase, phaseEndsAt, completedFocus]);

  const seconds = useMemo(() => {
    if (!session) return 0;
    return elapsedSeconds(
      {
        startedAt: new Date(session.startedAt),
        pausedSeconds: session.pausedSeconds,
        pausedAt: session.pausedAt ? new Date(session.pausedAt) : null,
        status: session.status,
      },
      new Date(now),
    );
  }, [session, now]);

  /** O relógio como fica depois da ação, sem esperar o servidor. */
  function predict(
    current: ActiveSession,
    action: "pause" | "resume" | "finish",
  ): ActiveSession | null {
    if (action === "finish") return null;
    const at = Date.now();
    if (action === "resume") {
      if (current.status !== "PAUSED" || !current.pausedAt) return current;
      const paused = Math.floor((at - new Date(current.pausedAt).getTime()) / 1000);
      return {
        ...current,
        status: "RUNNING",
        pausedAt: null,
        pausedSeconds: current.pausedSeconds + Math.max(0, paused),
      };
    }
    // pausar para o relógio no instante do clique
    if (current.status === "PAUSED") return current;
    return { ...current, status: "PAUSED", pausedAt: new Date(at).toISOString() };
  }

  const remainingSeconds = Math.max(0, Math.floor((phaseEndsAt - now) / 1000));

  async function requestAction(
    action: "pause" | "resume" | "finish",
  ): Promise<boolean> {
    if (!session || session.id === PENDING_ID || inFlightRef.current) {
      return false;
    }
    inFlightRef.current = true;

    if (action === "finish") hapticSuccess();
    else hapticLight();

    const before = optimistic;
    setOptimistic({ from: active, session: predict(session, action) });
    setNow(Date.now());
    setError(null);

    try {
      const response = await fetch(`/api/study-sessions/${session.id}`, {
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
      // volta ao que era antes do clique
      setOptimistic(before);
      setError(
        requestError instanceof Error
          ? requestError.message
          : "Erro inesperado.",
      );
      return false;
    } finally {
      inFlightRef.current = false;
    }
  }

  async function advance() {
    if (!session || transitioningRef.current) return;
    transitioningRef.current = true;
    hapticSuccess();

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
    if (inFlightRef.current) return false;
    inFlightRef.current = true;
    hapticMedium();
    // o relógio já começa a contar; o servidor grava o início oficial
    setOptimistic({
      from: active,
      session: {
        id: PENDING_ID,
        status: "RUNNING",
        mode: input.mode,
        startedAt: new Date().toISOString(),
        pausedSeconds: 0,
        pausedAt: null,
        subjectId: input.subjectId,
      },
    });
    setNow(Date.now());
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
      const payload = (await response.json().catch(() => null)) as
        | { id?: string; error?: string }
        | null;

      if (!response.ok || !payload?.id) {
        throw new Error(payload?.error ?? "Não foi possível iniciar a sessão.");
      }

      // troca o id provisório pelo de verdade; o início oficial chega com a
      // página atualizada
      const id = payload.id;
      setOptimistic((current) =>
        current?.session
          ? { ...current, session: { ...current.session, id } }
          : current,
      );
      router.refresh();
      announceTimerChange();
      return true;
    } catch (requestError) {
      setOptimistic(null);
      setError(
        requestError instanceof Error
          ? requestError.message
          : "Erro inesperado.",
      );
      return false;
    } finally {
      inFlightRef.current = false;
    }
  }

  async function finish(): Promise<boolean> {
    if (!session) return false;
    try {
      localStorage.removeItem(`pomodoro:${session.id}`);
    } catch {
      // ignora
    }
    const finished = { sessionId: session.id, seconds };
    const ok = await requestAction("finish");
    // a foca comemora a sessão (a sessão provisória ainda não tem id)
    if (ok && finished.sessionId !== PENDING_ID) {
      celebrate({ kind: "session", ...finished });
    }
    return ok;
  }

  useEffect(() => {
    if (!session) return;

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
  }, [session, isPomodoro, phaseEndsAt, phase, completedFocus]);

  return {
    /** a sessão como aparece agora, já com a pausa ou a retomada */
    session,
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
