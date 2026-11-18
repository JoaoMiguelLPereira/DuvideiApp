"use client";

import { useRouter } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";

import { POMODORO, elapsedSeconds, formatClock } from "@respondeaki/core";

import { Alert } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Select } from "@/components/ui/form";

export type ActiveSession = {
  id: string;
  status: "RUNNING" | "PAUSED";
  mode: "FREE" | "POMODORO";
  startedAt: string;
  pausedSeconds: number;
  pausedAt: string | null;
  subjectId: string | null;
};

export type SubjectOption = { id: string; name: string; course: string };

type Phase = "focus" | "shortBreak" | "longBreak";

const PHASE_LABEL: Record<Phase, string> = {
  focus: "Foco",
  shortBreak: "Pausa curta",
  longBreak: "Pausa longa",
};

function phaseDurationMs(phase: Phase): number {
  const seconds =
    phase === "focus"
      ? POMODORO.focus
      : phase === "shortBreak"
        ? POMODORO.shortBreak
        : POMODORO.longBreak;
  return seconds * 1000;
}

export function StudyTimer({
  active,
  subjects,
}: {
  active: ActiveSession | null;
  subjects: SubjectOption[];
}) {
  const router = useRouter();
  const [now, setNow] = useState(() => Date.now());
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [subjectId, setSubjectId] = useState(subjects[0]?.id ?? "");
  const [mode, setMode] = useState<"FREE" | "POMODORO">("FREE");
  const [isPublic, setIsPublic] = useState(false);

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
    if (!active || active.mode !== "POMODORO") return;
    try {
      localStorage.setItem(
        `pomodoro:${active.id}`,
        JSON.stringify({ phase, phaseEndsAt, completedFocus }),
      );
    } catch {
      // ignora
    }
  }, [active, phase, phaseEndsAt, completedFocus]);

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

  const subjectName =
    subjects.find((subject) => subject.id === active?.subjectId)?.name ?? null;

  async function serverAction(action: "pause" | "resume" | "finish") {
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
        await serverAction("pause");
      } else {
        setPhase("focus");
        setPhaseEndsAt(Date.now() + phaseDurationMs("focus"));
        await serverAction("resume");
      }
    } finally {
      transitioningRef.current = false;
    }
  }

  async function startSession() {
    setPending(true);
    setError(null);

    try {
      const response = await fetch("/api/study-sessions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          subjectId: subjectId || null,
          mode,
          visibility: isPublic ? "PUBLIC" : "PRIVATE",
        }),
      });
      const payload = (await response.json().catch(() => null)) as {
        error?: string;
      } | null;

      if (!response.ok) {
        throw new Error(payload?.error ?? "Não foi possível iniciar a sessão.");
      }

      router.refresh();
    } catch (requestError) {
      setError(
        requestError instanceof Error
          ? requestError.message
          : "Erro inesperado.",
      );
    } finally {
      setPending(false);
    }
  }

  async function finishSession() {
    if (!active) return;
    try {
      localStorage.removeItem(`pomodoro:${active.id}`);
    } catch {
      // ignora
    }
    await serverAction("finish");
  }

  return (
    <div className="flex h-full flex-col justify-between rounded-2xl bg-ink-900 p-5 text-white shadow-sm">
      <div>
        <div className="flex items-center justify-between">
          <p className="text-sm font-medium text-white/70">Cronômetro</p>
          <span
            className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-medium ${
              active?.status === "PAUSED" || (isPomodoro && phase !== "focus")
                ? "bg-amber-400/15 text-amber-300"
                : active
                  ? "bg-emerald-400/15 text-emerald-300"
                  : "bg-white/10 text-white/60"
            }`}
          >
            <span
              className={`size-1.5 rounded-full ${
                active?.status === "PAUSED" || (isPomodoro && phase !== "focus")
                  ? "bg-amber-400"
                  : active
                    ? "animate-pulse bg-emerald-400"
                    : "bg-white/40"
              }`}
            />
            {isPomodoro
              ? PHASE_LABEL[phase]
              : active?.status === "PAUSED"
                ? "Pausado"
                : active
                  ? "Em andamento"
                  : "Parado"}
          </span>
        </div>

        {isPomodoro && active ? (
          <>
            <p className="mt-4 font-mono text-4xl font-semibold tabular-nums tracking-tight sm:text-5xl">
              {formatClock(remainingSeconds)}
            </p>
            <p className="mt-1 text-sm text-white/50">
              {phase === "focus"
                ? `Ciclo ${Math.min(completedFocus + 1, POMODORO.cyclesBeforeLongBreak)} de ${POMODORO.cyclesBeforeLongBreak}`
                : `${completedFocus} foco(s) concluído(s)`}
              {subjectName ? ` · ${subjectName}` : ""}
            </p>
          </>
        ) : (
          <>
            <p className="mt-4 font-mono text-4xl font-semibold tabular-nums tracking-tight sm:text-5xl">
              {formatClock(active ? seconds : 0)}
            </p>
            <p className="mt-1 text-sm text-white/50">
              {subjectName ?? "Escolha uma matéria para começar"}
            </p>
          </>
        )}

        {error ? (
          <Alert
            tone="error"
            className="mt-4 bg-red-500/10 text-red-200 ring-red-400/30"
          >
            {error}
          </Alert>
        ) : null}
      </div>

      <div className="mt-6 space-y-3">
        {active ? (
          <div className="flex flex-wrap gap-2">
            {isPomodoro ? (
              <Button
                variant="secondary"
                size="sm"
                disabled={pending}
                onClick={() => void advance()}
              >
                {pending ? "Aguarde..." : "Pular fase"}
              </Button>
            ) : active.status === "RUNNING" ? (
              <Button
                variant="secondary"
                size="sm"
                disabled={pending}
                onClick={() => void serverAction("pause")}
              >
                Pausar
              </Button>
            ) : (
              <Button
                variant="secondary"
                size="sm"
                disabled={pending}
                onClick={() => void serverAction("resume")}
              >
                Retomar
              </Button>
            )}
            <Button
              variant="danger"
              size="sm"
              disabled={pending}
              onClick={() => void finishSession()}
            >
              {pending ? "Salvando..." : "Finalizar"}
            </Button>
          </div>
        ) : (
          <>
            <Select
              value={subjectId}
              onChange={(event) => setSubjectId(event.target.value)}
              className="border-white/15 bg-white/10 text-white"
              aria-label="Matéria da sessão"
            >
              <option value="">Sem matéria específica</option>
              {subjects.map((subject) => (
                <option key={subject.id} value={subject.id} className="text-ink-900">
                  {subject.name} — {subject.course}
                </option>
              ))}
            </Select>

            <Select
              value={mode}
              onChange={(event) =>
                setMode(event.target.value as "FREE" | "POMODORO")
              }
              className="border-white/15 bg-white/10 text-white"
              aria-label="Modo de estudo"
            >
              <option value="FREE" className="text-ink-900">
                Livre (cronômetro aberto)
              </option>
              <option value="POMODORO" className="text-ink-900">
                Pomodoro (25/5/15 min)
              </option>
            </Select>

            <label className="flex items-center gap-2 text-sm text-white/70">
              <input
                type="checkbox"
                checked={isPublic}
                onChange={(event) => setIsPublic(event.target.checked)}
                className="size-4 rounded border-white/30 accent-brand-500"
              />
              Publicar no meu perfil
            </label>

            <Button
              className="w-full bg-white text-ink-900 hover:bg-white/90"
              disabled={pending}
              onClick={() => void startSession()}
            >
              {pending ? "Iniciando..." : "Iniciar sessão"}
            </Button>
          </>
        )}

        <p className="text-xs text-white/40">
          A duração é calculada no servidor — pode fechar a aba sem perder a
          sessão (máximo de 8h). No Pomodoro, as pausas não contam.
        </p>
      </div>
    </div>
  );
}
