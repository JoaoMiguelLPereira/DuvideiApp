"use client";

import { useState } from "react";

import { POMODORO, formatClock } from "@respondeaki/core";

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

  const subjectName =
    subjects.find((subject) => subject.id === active?.subjectId)?.name ?? null;

  return (
    <div className="relative flex h-full flex-col justify-between overflow-hidden rounded-3xl bg-panel p-5 text-white shadow-sm sm:p-6">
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

      <div className="relative z-10 mt-6 space-y-3">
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
                onClick={() => void pause()}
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
              onClick={() => void finish()}
            >
              {pending ? "Salvando..." : "Finalizar"}
            </Button>
          </div>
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
              variant="secondary"
              className="w-full dark:bg-brand-600 dark:text-white dark:ring-0 dark:hover:bg-brand-700"
              disabled={pending || addingSubject}
              onClick={() =>
                void startSession({
                  subjectId: subjectId || null,
                  mode,
                  visibility: isPublic ? "PUBLIC" : "PRIVATE",
                })
              }
            >
              {pending ? "Iniciando..." : "Iniciar sessão"}
            </Button>
          </>
        )}

        <p className="text-xs text-white/60">
          A duração é calculada no servidor — pode fechar a aba sem perder a
          sessão (máximo de 8h). No Pomodoro, as pausas não contam.
        </p>
      </div>
    </div>
  );
}
