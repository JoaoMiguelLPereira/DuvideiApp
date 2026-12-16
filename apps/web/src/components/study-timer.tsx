"use client";

import Link from "next/link";
import { useState } from "react";

import { POMODORO } from "@respondeaki/core";

import {
  LAP_SECONDS,
  LapDots,
  LapRing,
  formatClock,
  useMounted,
} from "@/components/lap-ring";
import {
  DEFAULT_GOAL_MINUTES,
  GOAL_OPTIONS,
  formatGoal,
  saveStudyGoal,
  useStudyGoal,
} from "@/components/study-goal";
import { useTauntGuard } from "@/components/study-taunts";
import { SessionNote } from "@/components/session-note";
import { SubjectSelect } from "@/components/subject-select";
import {
  PHASE_LABEL,
  useStudySession,
  type ActiveSession,
  type SubjectOption,
} from "@/components/use-study-session";
import { Alert } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Select } from "@/components/ui/form";

export function StudyTimer({
  active: serverActive,
  subjects,
}: {
  active: ActiveSession | null;
  subjects: SubjectOption[];
}) {
  const {
    pending,
    session,
    error,
    isPomodoro,
    phase,
    completedFocus,
    seconds,
    remainingSeconds,
    startSession,
    pause,
    resume,
    finish,
    advance,
  } = useStudySession(serverActive);
  // já com o que foi clicado, antes de o servidor confirmar
  const active = session;
  const [subjectId, setSubjectId] = useState(subjects[0]?.id ?? "");
  const [addingSubject, setAddingSubject] = useState(false);
  const [mode, setMode] = useState<"FREE" | "POMODORO">("FREE");
  const [isPublic, setIsPublic] = useState(false);
  const [goalChoice, setGoalChoice] = useState<number>(DEFAULT_GOAL_MINUTES);
  const { guard, dialog } = useTauntGuard();

  const subjectName =
    subjects.find((subject) => subject.id === active?.subjectId)?.name ?? null;

  // o relógio só aparece depois de montar, para a hidratação bater
  const mounted = useMounted();
  const hidden = Boolean(active) && !mounted;
  const elapsed = active && mounted ? seconds : 0;
  const shownRemaining = mounted ? remainingSeconds : 0;
  const lap = Math.floor(elapsed / LAP_SECONDS);
  const goal = useStudyGoal(Boolean(active), mounted);
  const goalSeconds = !isPomodoro && goal > 0 ? goal * 60 : 0;
  const goalLeft = goalSeconds - elapsed;
  const goalDone = goalSeconds > 0 && goalLeft <= 0;

  let clock = formatClock(isPomodoro && active ? shownRemaining : elapsed);
  let caption = isPomodoro && active
    ? phase === "focus"
      ? `Ciclo ${Math.min(completedFocus + 1, POMODORO.cyclesBeforeLongBreak)} de ${POMODORO.cyclesBeforeLongBreak}`
      : `${completedFocus} foco(s) concluído(s)`
    : active
      ? `Volta ${lap + 1} · ${Math.floor((elapsed % LAP_SECONDS) / 60)} de 40 min`
      : "Voltas de 40 min";
  if (active && goalSeconds > 0) {
    clock = goalDone ? `+${formatClock(-goalLeft)}` : formatClock(goalLeft);
    caption = goalDone
      ? `Meta de ${formatGoal(goal)} batida!`
      : `Meta ${formatGoal(goal)} · ${formatClock(elapsed)} estudados`;
  }

  return (
    <div className="relative flex h-full flex-col justify-between overflow-hidden rounded-3xl fokar-timer-panel p-5 text-white shadow-sm sm:p-6">
      <div
        aria-hidden
        className="fokar-orb pointer-events-none -top-16 -right-12 absolute size-64 rounded-full opacity-75 blur-2xl"
      />
      <svg
        aria-hidden
        viewBox="0 0 360 220"
        className="pointer-events-none absolute inset-0 h-full w-full opacity-20"
        fill="none"
      >
        <path
          d="M-30 190 C 90 40, 220 200, 390 20"
          stroke="white"
          strokeWidth="0.9"
        />
      </svg>
      <div className="relative z-10">
        <div className="flex items-center justify-between">
          <p className="text-sm font-medium text-white/75">Cronômetro</p>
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

        <div className="mt-4 flex flex-col items-center gap-3">
          <Link
            href="/cronometro"
            aria-label="Abrir o cronômetro em tela cheia"
            className="group block rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60"
          >
            <LapRing
              elapsed={elapsed}
              running={Boolean(active)}
              paused={active?.status === "PAUSED"}
              hidden={hidden}
              onDark
              goalSeconds={goalSeconds}
              className="w-[13.5rem] transition-transform group-hover:scale-[1.02] sm:w-[15rem]"
            >
              <span className="font-mono text-[17cqw] font-semibold leading-none tabular-nums tracking-tight">
                {clock}
              </span>
              <span
                className={`mt-[3cqw] max-w-full truncate text-[5cqw] ${goalDone ? "font-semibold text-emerald-300" : "text-white/60"}`}
              >
                {caption}
              </span>
              {subjectName && active ? (
                <span className="mt-[1cqw] max-w-full truncate text-[4.5cqw] text-white/45">
                  {subjectName}
                </span>
              ) : null}
            </LapRing>
          </Link>
          <LapDots laps={lap} className="text-white" />
          <Link
            href="/cronometro"
            className="text-xs font-medium text-white/70 hover:text-white hover:underline"
          >
            Abrir em tela cheia →
          </Link>
        </div>

        {error ? (
          <Alert
            tone="error"
            className="mt-4 bg-red-500/10 text-red-200 ring-red-400/30"
          >
            {error}
          </Alert>
        ) : null}
      </div>

      <div className="relative z-10 mt-6 space-y-3">
        {active ? (
          <>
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
                onClick={() => guard("pause", elapsed, goal, () => void pause())}
              >
                Pausar
              </Button>
            ) : (
              <Button
                variant="secondary"
                size="sm"
                disabled={pending}
                onClick={() => void resume()}
              >
                Retomar
              </Button>
            )}
            <Button
              variant="danger"
              size="sm"
              disabled={pending}
              onClick={() =>
                guard("finish", elapsed, isPomodoro ? 0 : goal, () => void finish())
              }
            >
              {pending ? "Salvando..." : "Finalizar"}
            </Button>
          </div>
          {active.id !== "iniciando" ? (
            <SessionNote
              key={active.id}
              sessionId={active.id}
              initialNote={active.note ?? null}
              tone="dark"
            />
          ) : null}
          </>
        ) : (
          <>
            <SubjectSelect
              subjects={subjects}
              value={subjectId}
              onChange={setSubjectId}
              onAddingChange={setAddingSubject}
              placeholder="Sem matéria específica"
              dark
            />

            <Select
              value={mode}
              onChange={(event) =>
                setMode(event.target.value as "FREE" | "POMODORO")
              }
              className="border-white/15 bg-white/10 text-white"
              aria-label="Modo de estudo"
            >
              <option value="FREE">
                Livre (cronômetro aberto)
              </option>
              <option value="POMODORO">
                Pomodoro (25/5/15 min)
              </option>
            </Select>

            {mode === "FREE" ? (
              <Select
                value={String(goalChoice)}
                onChange={(event) => setGoalChoice(Number(event.target.value))}
                className="border-white/15 bg-white/10 text-white"
                aria-label="Meta de tempo"
              >
                {GOAL_OPTIONS.map((minutes) => (
                  <option key={minutes} value={minutes}>
                    {minutes === 0 ? "Sem meta de tempo" : `Meta: ${formatGoal(minutes)}`}
                  </option>
                ))}
              </Select>
            ) : null}

            <label className="flex items-center gap-2 text-sm text-white/70">
              <input
                type="checkbox"
                checked={isPublic}
                onChange={(event) => setIsPublic(event.target.checked)}
                className="size-4 rounded border-white/30"
                style={{ accentColor: "var(--timer-ring)" }}
              />
              Publicar no meu perfil
            </label>

            <Button
              variant="primary"
              className="fokar-timer-cta w-full"
              disabled={pending || addingSubject}
              onClick={() => {
                saveStudyGoal(mode === "FREE" ? goalChoice : 0);
                void startSession({
                  subjectId: subjectId || null,
                  mode,
                  visibility: isPublic ? "PUBLIC" : "PRIVATE",
                });
              }}
            >
              {pending ? "Iniciando..." : "Iniciar sessão"}
            </Button>
          </>
        )}

        <p className="text-xs text-white/60">
          Com meta, o círculo vai sendo comido até zerar; sem meta, cada volta
          são 40 minutos. A duração é calculada no
          servidor — pode fechar a aba sem perder a sessão (máximo de 8h). No
          Pomodoro, as pausas não contam.
        </p>
      </div>
      {dialog}
    </div>
  );
}
