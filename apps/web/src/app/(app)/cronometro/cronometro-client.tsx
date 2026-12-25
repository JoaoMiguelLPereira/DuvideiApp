"use client";

import Link from "next/link";
import { useCallback, useEffect, useState } from "react";

import { POMODORO } from "@respondeaki/core";

import {
  LAP_SECONDS,
  LapDots,
  LapRing,
  formatClock,
  useMounted,
} from "@/components/lap-ring";
import {
  formatGoal,
  saveStudyGoal,
  usePreferredStudyGoal,
  useStudyGoal,
} from "@/components/study-goal";
import { SessionNote } from "@/components/session-note";
import { StudyGoalPicker } from "@/components/study-goal-picker";
import { useTauntGuard } from "@/components/study-taunts";
import { TimerSnowman } from "@/components/timer-snowman";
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

function useFullscreen() {
  const [isFullscreen, setIsFullscreen] = useState(false);

  useEffect(() => {
    const sync = () => setIsFullscreen(document.fullscreenElement !== null);
    sync();
    document.addEventListener("fullscreenchange", sync);
    return () => document.removeEventListener("fullscreenchange", sync);
  }, []);

  const toggle = useCallback(() => {
    if (document.fullscreenElement) {
      void document.exitFullscreen().catch(() => {});
    } else {
      void document.documentElement.requestFullscreen?.().catch(() => {});
    }
  }, []);

  return { isFullscreen, toggle };
}

/**
 * Cronômetro em tela inteira: um círculo em que cada volta são 40 minutos,
 * cada vez mais escuro a cada volta concluída. Usa a mesma sessão do painel e
 * do cronômetro flutuante.
 */
export function CronometroClient({
  active: serverActive,
  subjects,
  initialSubjectId,
}: {
  active: ActiveSession | null;
  subjects: SubjectOption[];
  /** matéria que já vem escolhida (quem aceitou um convite para estudar) */
  initialSubjectId?: string;
}) {
  const timer = useStudySession(serverActive);
  const session = timer.session;
  const mounted = useMounted();
  const { isFullscreen, toggle: toggleFullscreen } = useFullscreen();

  const [subjectId, setSubjectId] = useState(
    subjects.find((subject) => subject.id === initialSubjectId)?.id ??
      subjects[0]?.id ??
      "",
  );
  const [addingSubject, setAddingSubject] = useState(false);
  const [mode, setMode] = useState<"FREE" | "POMODORO">("FREE");
  const [isPublic, setIsPublic] = useState(false);
  const [goalChoice, setGoalChoice] = usePreferredStudyGoal();
  const { guard, dialog } = useTauntGuard();

  const hidden = Boolean(session) && !mounted;
  const elapsed = session && mounted ? timer.seconds : 0;
  const lap = Math.floor(elapsed / LAP_SECONDS);
  const paused = session?.status === "PAUSED";
  const goal = useStudyGoal(Boolean(session), mounted);
  const goalSeconds = !timer.isPomodoro && goal > 0 ? goal * 60 : 0;
  const goalLeft = goalSeconds - elapsed;
  const goalDone = goalSeconds > 0 && goalLeft <= 0;

  const subjectName =
    subjects.find((subject) => subject.id === session?.subjectId)?.name ?? null;

  let label = "Pronto para começar";
  let detail =
    mode === "POMODORO"
      ? "Pomodoro · 25 min foco / 5 min pausa"
      : goalChoice > 0
        ? `Tempo alvo: ${formatGoal(goalChoice)}`
        : "Sem tempo alvo · voltas de 40 min";
  if (session) {
    if (timer.isPomodoro) {
      label = PHASE_LABEL[timer.phase];
      detail = `Faltam ${formatClock(mounted ? timer.remainingSeconds : 0)}${subjectName ? ` · ${subjectName}` : ""}`;
    } else {
      label = paused ? "Pausado" : (subjectName ?? "Estudo livre");
      detail = `Volta ${lap + 1} · ${Math.floor((elapsed % LAP_SECONDS) / 60)} de 40 min`;
      if (goalSeconds > 0) {
        detail = goalDone
          ? `Meta de ${formatGoal(goal)} batida! ${formatClock(elapsed)} estudados`
          : `Meta ${formatGoal(goal)} · ${formatClock(elapsed)} estudados`;
      }
    }
  }
  const clock = session
    ? goalSeconds > 0
      ? goalDone
        ? `+${formatClock(-goalLeft)}`
        : formatClock(goalLeft)
      : formatClock(elapsed)
    : mode === "POMODORO"
      ? formatClock(POMODORO.focus)
      : goalChoice > 0
        ? formatClock(goalChoice * 60)
        : formatClock(0);

  const toggleRun = useCallback(() => {
    if (!session || timer.pending) return;
    if (timer.isPomodoro) void timer.advance();
    else if (session.status === "RUNNING")
      guard("pause", elapsed, goal, () => void timer.pause());
    else void timer.resume();
  }, [session, timer, guard, elapsed, goal]);

  // espaço pausa/retoma, F alterna a tela cheia
  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      const target = event.target as HTMLElement | null;
      if (target?.closest("input, textarea, select, button, a")) return;
      if (event.code === "Space" && session) {
        event.preventDefault();
        toggleRun();
      } else if (event.key === "f" || event.key === "F") {
        toggleFullscreen();
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [session, toggleRun, toggleFullscreen]);

  // as opções ocupam espaço: com elas na tela, o anel fica menor
  const ringWidth = session
    ? "min(88vw, calc(100dvh - 13rem), 46rem)"
    : "min(78vw, calc(100dvh - 27rem), 38rem)";

  return (
    // cobre o cabeçalho, a barra de abas e o cronômetro flutuante
    <div className="fixed inset-0 z-50 flex flex-col overflow-y-auto bg-ink-50 text-ink-900">
      <div className="fokar-aura-bg pointer-events-none fixed inset-0 opacity-60" />

      <header className="relative flex items-center justify-between gap-2 px-4 pt-[max(1rem,env(safe-area-inset-top))] sm:px-6">
        <Link
          href="/painel"
          className="inline-flex h-10 items-center gap-1.5 rounded-full px-3 text-sm font-medium text-ink-600 transition-colors hover:bg-ink-100 hover:text-ink-900"
        >
          <span aria-hidden>←</span> Voltar ao painel
        </Link>
        <button
          type="button"
          onClick={toggleFullscreen}
          className="inline-flex h-10 items-center rounded-full px-3 text-sm font-medium text-ink-600 transition-colors hover:bg-ink-100 hover:text-ink-900"
          aria-keyshortcuts="F"
        >
          {isFullscreen ? "Sair da tela cheia" : "Tela cheia"}
        </button>
      </header>

      <main className="relative flex flex-1 flex-col items-center justify-center gap-5 px-4 py-4 pb-[max(1.5rem,env(safe-area-inset-bottom))]">
        <div
          className="relative max-w-full shrink-0"
          style={{ width: ringWidth, minWidth: "12rem" }}
        >
          <LapRing
            elapsed={elapsed}
            running={Boolean(session)}
            paused={paused}
            hidden={hidden}
            goalSeconds={goalSeconds}
            className="w-full"
          >
            <span
              role="timer"
              aria-label={
                session
                  ? `${formatClock(elapsed)} de estudo`
                  : `Tempo alvo ${clock}`
              }
              className={
                "font-mono text-[17cqw] font-semibold leading-none tabular-nums tracking-tight transition-opacity " +
                (paused ? "opacity-60" : "")
              }
            >
              {clock}
            </span>
            <span className="mt-[3cqw] max-w-full truncate text-[clamp(0.8rem,4.2cqw,1.25rem)] font-medium text-ink-600">
              {label}
            </span>
            <span className="mt-[1cqw] max-w-full text-[clamp(0.7rem,3.2cqw,0.95rem)] text-ink-400">
              {detail}
            </span>
          </LapRing>
          <TimerSnowman />
        </div>

        <LapDots laps={lap} />

        {timer.error ? <Alert tone="error">{timer.error}</Alert> : null}

        {session ? (
          <div className="flex w-full max-w-sm gap-2 sm:justify-center">
            <Button
              variant="secondary"
              size="lg"
              className="flex-1 sm:flex-none"
              disabled={timer.pending}
              onClick={toggleRun}
              aria-keyshortcuts="Space"
            >
              {timer.isPomodoro ? "Pular fase" : paused ? "Retomar" : "Pausar"}
            </Button>
            <Button
              variant="danger"
              size="lg"
              className="flex-1 sm:flex-none"
              disabled={timer.pending}
              onClick={() =>
                guard("finish", elapsed, timer.isPomodoro ? 0 : goal, () => void timer.finish())
              }
            >
              Finalizar
            </Button>
          </div>
        ) : null}

        {session && session.id !== "iniciando" ? (
          <SessionNote
            key={session.id}
            sessionId={session.id}
            initialNote={session.note ?? null}
            className="w-full max-w-sm"
          />
        ) : null}

        {session ? null : (
          <div className="w-full max-w-sm space-y-3">
            <SubjectSelect
              subjects={subjects}
              value={subjectId}
              onChange={setSubjectId}
              onAddingChange={setAddingSubject}
              placeholder="Sem matéria específica"
            />
            <div className="grid grid-cols-[1fr_auto] items-center gap-3">
              <Select
                value={mode}
                onChange={(event) => setMode(event.target.value as "FREE" | "POMODORO")}
                aria-label="Modo de estudo"
              >
                <option value="FREE">Livre (voltas de 40 min)</option>
                <option value="POMODORO">Pomodoro (25/5/15 min)</option>
              </Select>
              <label className="flex items-center gap-2 text-sm text-ink-600">
                <input
                  type="checkbox"
                  checked={isPublic}
                  onChange={(event) => setIsPublic(event.target.checked)}
                  className="size-4 rounded accent-brand-600"
                />
                Publicar
              </label>
            </div>
            {mode === "FREE" ? (
              <StudyGoalPicker value={goalChoice} onChange={setGoalChoice} />
            ) : null}
            <Button
              size="lg"
              className="w-full"
              disabled={timer.pending || addingSubject}
              onClick={() => {
                saveStudyGoal(mode === "FREE" ? goalChoice : 0);
                void timer.startSession({
                  subjectId: subjectId || null,
                  mode,
                  visibility: isPublic ? "PUBLIC" : "PRIVATE",
                });
              }}
            >
              Começar a estudar
            </Button>
          </div>
        )}
      </main>
      {dialog}
    </div>
  );
}
