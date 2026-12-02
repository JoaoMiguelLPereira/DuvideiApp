"use client";

import { useState } from "react";

import { POMODORO } from "@respondeaki/core";

import { CircularTimer } from "@/components/circular-timer";
import { SubjectSelect } from "@/components/subject-select";
import {
  PHASE_LABEL,
  phaseDurationMs,
  useStudySession,
  type ActiveSession,
  type SubjectOption,
} from "@/components/use-study-session";
import { Alert } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Select } from "@/components/ui/form";

function formatTimer(totalSeconds: number): string {
  const s = Math.max(0, Math.floor(totalSeconds));
  const hours = Math.floor(s / 3600);
  const minutes = Math.floor((s % 3600) / 60);
  const sec = s % 60;
  const mm = String(minutes).padStart(2, "0");
  const ss = String(sec).padStart(2, "0");
  return hours > 0 ? `${hours}:${mm}:${ss}` : `${mm}:${ss}`;
}

const TARGETS = [30, 45, 60, 90, 120];

export function CronometroClient({
  active: serverActive,
  subjects,
}: {
  active: ActiveSession | null;
  subjects: SubjectOption[];
}) {
  const timer = useStudySession(serverActive);
  // já com o que foi clicado, antes de o servidor confirmar
  const active = timer.session;
  const [subjectId, setSubjectId] = useState(subjects[0]?.id ?? "");
  const [addingSubject, setAddingSubject] = useState(false);
  const [mode, setMode] = useState<"FREE" | "POMODORO">("FREE");
  const [isPublic, setIsPublic] = useState(false);
  const [targetMin, setTargetMin] = useState(60);

  const subjectName =
    subjects.find((subject) => subject.id === active?.subjectId)?.name ?? null;

  let progress = 0;
  let time = "00:00";
  let label = "Pronto para começar";
  let subtitle: string | undefined;
  let tone: "brand" | "break" = "brand";

  if (active && timer.isPomodoro) {
    const durationMs = phaseDurationMs(timer.phase);
    const elapsedMs = Math.min(
      durationMs,
      Math.max(0, durationMs - timer.remainingSeconds * 1000),
    );
    progress = durationMs > 0 ? elapsedMs / durationMs : 0;
    time = formatTimer(timer.remainingSeconds);
    label = PHASE_LABEL[timer.phase];
    const cycle = Math.min(
      timer.completedFocus + 1,
      POMODORO.cyclesBeforeLongBreak,
    );
    subtitle =
      timer.phase === "focus"
        ? `Ciclo ${cycle} de ${POMODORO.cyclesBeforeLongBreak}${subjectName ? ` · ${subjectName}` : ""}`
        : `${timer.completedFocus} foco(s) concluído(s)`;
    tone = timer.phase === "focus" ? "brand" : "break";
  } else if (active) {
    const targetSeconds = targetMin * 60;
    progress = Math.min(1, timer.seconds / targetSeconds);
    time = formatTimer(timer.seconds);
    label = subjectName ?? "Estudo livre";
    subtitle = `Meta da sessão: ${targetMin} min`;
  }

  async function handleStart() {
    await timer.startSession({
      subjectId: subjectId || null,
      mode,
      visibility: isPublic ? "PUBLIC" : "PRIVATE",
    });
  }

  return (
    <div className="flex flex-col items-center gap-6 sm:gap-8">
      <CircularTimer
        progress={progress}
        time={time}
        label={label}
        subtitle={subtitle}
        tone={tone}
      />

      {timer.error ? <Alert tone="error">{timer.error}</Alert> : null}

      <div className="w-full max-w-sm space-y-3">
        {active ? (
          <div className="flex w-full gap-2 sm:justify-center">
            {timer.isPomodoro ? (
              <Button
                variant="secondary"
                className="flex-1 sm:flex-none"
                disabled={timer.pending}
                onClick={() => void timer.advance()}
              >
                {timer.pending ? "Aguarde..." : "Pular fase"}
              </Button>
            ) : active.status === "RUNNING" ? (
              <Button
                variant="secondary"
                className="flex-1 sm:flex-none"
                disabled={timer.pending}
                onClick={() => void timer.pause()}
              >
                Pausar
              </Button>
            ) : (
              <Button
                variant="secondary"
                className="flex-1 sm:flex-none"
                disabled={timer.pending}
                onClick={() => void timer.resume()}
              >
                Retomar
              </Button>
            )}
            <Button
              variant="danger"
              className="flex-1 sm:flex-none"
              disabled={timer.pending}
              onClick={() => void timer.finish()}
            >
              {timer.pending ? "Salvando..." : "Finalizar"}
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
            />

            <div className="grid grid-cols-2 gap-3">
              <Select
                value={mode}
                onChange={(event) =>
                  setMode(event.target.value as "FREE" | "POMODORO")
                }
              >
                <option value="FREE">Livre</option>
                <option value="POMODORO">Pomodoro</option>
              </Select>

              {mode === "FREE" ? (
                <Select
                  value={targetMin}
                  onChange={(event) => setTargetMin(Number(event.target.value))}
                >
                  {TARGETS.map((target) => (
                    <option key={target} value={target}>
                      {target} min
                    </option>
                  ))}
                </Select>
              ) : (
                <div className="flex items-center justify-center rounded-xl border border-ink-200 bg-ink-50 text-sm text-ink-500">
                  25/5/15 min
                </div>
              )}
            </div>

            <label className="flex items-center gap-2 text-sm text-ink-600">
              <input
                type="checkbox"
                checked={isPublic}
                onChange={(event) => setIsPublic(event.target.checked)}
                className="size-4 rounded accent-brand-600"
              />
              Publicar no meu perfil
            </label>

            <Button
              className="w-full"
              size="lg"
              disabled={timer.pending || addingSubject}
              onClick={() => void handleStart()}
            >
              {timer.pending ? "Iniciando..." : "Iniciar"}
            </Button>
          </>
        )}
      </div>
    </div>
  );
}
