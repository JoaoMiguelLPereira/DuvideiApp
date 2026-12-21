"use client";

import { useCallback, useEffect, useRef, useState } from "react";

import { formatDuration, MAX_MESSAGE_NOTE } from "@respondeaki/core";

import { Button } from "@/components/ui/button";
import { Input, Select } from "@/components/ui/form";
import { DUEL_QUESTIONS, DUEL_SECONDS, formatDuelSeconds, type DuelCourse } from "@/lib/duels";
import { cn } from "@/lib/utils";
import type { ShareableSession } from "@/server/messages";

import { DuelLaunch } from "./duel-launch";

export type SubjectOption = { id: string; name: string; mine: boolean };

export type StudyPayload =
  | { kind: "SESSION"; sessionId: string; text: string }
  | { kind: "INVITE"; subjectId: string | null; at: string | null; text: string };

type Panel = "menu" | "session" | "invite" | "duel" | null;

/** "2026-12-04T15:30" no fuso do aparelho, para o <input type="datetime-local">. */
function toLocalInput(date: Date): string {
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}T${pad(date.getHours())}:${pad(date.getMinutes())}`;
}

/** Próxima hora cheia: um horário razoável para já vir preenchido. */
function nextFullHour(): Date {
  const date = new Date();
  date.setMinutes(0, 0, 0);
  date.setHours(date.getHours() + 1);
  return date;
}

/**
 * Botão "+" ao lado da caixa de texto: compartilhar uma sessão de estudo
 * concluída, chamar a pessoa para estudar ou desafiar para um duelo.
 */
export function StudyAttach({
  otherFirstName,
  subjects,
  disabled,
  onSend,
  duelCourses = [],
  onDuel,
}: {
  otherFirstName: string;
  subjects: SubjectOption[];
  disabled: boolean;
  /** devolve o erro, ou null quando enviou */
  onSend: (payload: StudyPayload) => Promise<string | null>;
  /** matérias com questões para duelo */
  duelCourses?: DuelCourse[];
  /** desafia para um duelo; devolve o erro, ou null quando enviou */
  onDuel?: (course: string, seconds: number) => Promise<string | null>;
}) {
  const root = useRef<HTMLDivElement>(null);
  const [panel, setPanel] = useState<Panel>(null);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // sessão
  const [sessions, setSessions] = useState<ShareableSession[] | null>(null);
  const [sessionsFailed, setSessionsFailed] = useState(false);
  const [sessionId, setSessionId] = useState<string | null>(null);

  // convite
  const [subjectId, setSubjectId] = useState("");
  const [whenMode, setWhenMode] = useState<"now" | "later">("now");
  const [when, setWhen] = useState(() => toLocalInput(nextFullHour()));

  const [note, setNote] = useState("");

  // duelo
  const [duelCourse, setDuelCourse] = useState(duelCourses[0]?.slug ?? "");
  const [duelSeconds, setDuelSeconds] = useState<number>(DUEL_SECONDS[0]);
  // animação de "desafio enviado": guarda o nome da matéria enquanto aparece
  const [launch, setLaunch] = useState<string | null>(null);
  const closeLaunch = useCallback(() => setLaunch(null), []);

  async function submitDuel() {
    if (!onDuel || !duelCourse) return;
    setSending(true);
    setError(null);
    const failure = await onDuel(duelCourse, duelSeconds);
    setSending(false);
    if (failure) {
      setError(failure);
      return;
    }
    setPanel(null);
    setLaunch(duelCourses.find((course) => course.slug === duelCourse)?.title ?? "Duelo");
  }

  useEffect(() => {
    if (!panel) return;
    const onPointer = (event: PointerEvent) => {
      const target = event.target as Element | null;
      if (root.current?.contains(target)) return;
      // a lista dos seletores de matéria abre fora do painel (portal): escolher uma opção não é clicar fora
      if (target?.closest?.("[data-select-popover]")) return;
      setPanel(null);
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setPanel(null);
    };
    document.addEventListener("pointerdown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, [panel]);

  async function loadSessions() {
    setSessionsFailed(false);
    try {
      const response = await fetch("/api/messages/sessoes");
      if (!response.ok) throw new Error();
      const data = (await response.json()) as { sessions: ShareableSession[] };
      setSessions(data.sessions);
      setSessionId((current) => current ?? data.sessions[0]?.id ?? null);
    } catch {
      setSessionsFailed(true);
    }
  }

  function open(next: Panel) {
    setError(null);
    setNote("");
    setPanel(next);
    if (next === "session" && sessions === null) void loadSessions();
  }

  async function submit() {
    let payload: StudyPayload;
    if (panel === "session") {
      if (!sessionId) return;
      payload = { kind: "SESSION", sessionId, text: note };
    } else {
      let at: string | null = null;
      if (whenMode === "later") {
        const date = new Date(when);
        if (Number.isNaN(date.getTime())) {
          setError("Escolha dia e hora.");
          return;
        }
        if (date.getTime() < Date.now()) {
          setError("Escolha um horário que ainda não passou.");
          return;
        }
        at = date.toISOString();
      }
      payload = { kind: "INVITE", subjectId: subjectId || null, at, text: note };
    }

    setSending(true);
    setError(null);
    const failure = await onSend(payload);
    setSending(false);
    if (failure) {
      setError(failure);
      return;
    }
    setPanel(null);
    setNote("");
    // a sessão pode ter acabado de terminar: a lista é refeita na próxima vez
    setSessions(null);
    setSessionId(null);
  }

  const mine = subjects.filter((subject) => subject.mine);
  const others = subjects.filter((subject) => !subject.mine);

  return (
    <div ref={root} className="relative shrink-0">
      {launch ? (
        <DuelLaunch otherName={otherFirstName} courseTitle={launch} onDone={closeLaunch} />
      ) : null}
      <button
        type="button"
        disabled={disabled}
        aria-expanded={panel !== null}
        aria-haspopup="menu"
        aria-label="Compartilhar sessão ou convidar para estudar"
        title="Sessão de estudo"
        onClick={() => (panel ? setPanel(null) : open("menu"))}
        className={cn(
          "grid size-10 place-items-center rounded-xl text-ink-600 ring-1 ring-inset ring-ink-200 transition-colors hover:bg-ink-100 hover:text-ink-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 disabled:opacity-60",
          panel && "bg-ink-100 text-ink-900",
        )}
      >
        <svg
          viewBox="0 0 24 24"
          className={cn("size-5 transition-transform", panel && "rotate-45")}
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          aria-hidden
        >
          <path d="M12 5v14M5 12h14" />
        </svg>
      </button>

      {panel === "menu" ? (
        <div
          role="menu"
          className="absolute bottom-full left-0 z-30 mb-2 w-64 rounded-2xl bg-surface p-1.5 shadow-xl ring-1 ring-ink-200"
        >
          <MenuItem
            title="Compartilhar sessão"
            hint="Mostre uma sessão que você concluiu"
            onClick={() => open("session")}
            icon={
              <>
                <circle cx="12" cy="13" r="7.5" />
                <path d="M12 9.5V13l2.5 2M10 2.5h4" />
              </>
            }
          />
          <MenuItem
            title="Convidar para estudar"
            hint={`Chame ${otherFirstName} para uma sessão`}
            onClick={() => open("invite")}
            icon={
              <>
                <rect x="4" y="5" width="16" height="15" rx="2" />
                <path d="M4 10h16M9 3v4M15 3v4" />
              </>
            }
          />
          {onDuel && duelCourses.length > 0 ? (
            <MenuItem
              title="Duelo de questões"
              hint={`Desafie ${otherFirstName}: quem acertar mais vence`}
              onClick={() => open("duel")}
              icon={
                <>
                  <path d="M14.5 17.5 3 6V3h3l11.5 11.5M13 19l6-6M16 16l4 4M19 21l2-2" />
                  <path d="M14.5 6.5 18 3h3v3l-3.5 3.5M5 14l4 4M7 17l-3 3M3 19l2 2" />
                </>
              }
            />
          ) : null}
        </div>
      ) : null}

      {panel === "duel" ? (
        <section
          aria-label="Desafiar para um duelo"
          className="absolute bottom-full left-0 z-30 mb-2 w-[min(22rem,calc(100vw-1.5rem))] rounded-2xl bg-surface p-4 shadow-xl ring-1 ring-ink-200"
        >
          <div className="mb-3 flex items-center justify-between">
            <h2 className="text-sm font-semibold text-ink-900">
              Desafiar {otherFirstName}
            </h2>
            <button
              type="button"
              className="text-xs font-medium text-link-700 hover:underline"
              onClick={() => open("menu")}
            >
              Voltar
            </button>
          </div>

          <div className="space-y-3">
            <label className="block text-xs font-medium text-ink-600">
              Matéria
              <Select
                className="mt-1 h-10"
                value={duelCourse}
                onChange={(event) => setDuelCourse(event.target.value)}
              >
                {[...new Set(duelCourses.map((course) => course.group))].map(
                  (group) => (
                    <optgroup key={group} label={group}>
                      {duelCourses
                        .filter((course) => course.group === group)
                        .map((course) => (
                          <option key={course.slug} value={course.slug}>
                            {course.title}
                          </option>
                        ))}
                    </optgroup>
                  ),
                )}
              </Select>
            </label>

            <fieldset>
              <legend className="text-xs font-medium text-ink-600">Tempo por questão</legend>
              <div className="mt-1 grid grid-cols-3 gap-2">
                {DUEL_SECONDS.map((seconds) => (
                  <button
                    key={seconds}
                    type="button"
                    aria-pressed={duelSeconds === seconds}
                    onClick={() => setDuelSeconds(seconds)}
                    className={cn(
                      "h-9 rounded-xl text-sm font-medium ring-1 ring-inset transition-colors",
                      duelSeconds === seconds
                        ? "bg-ink-900 text-ink-50 ring-ink-900"
                        : "text-ink-700 ring-ink-200 hover:bg-ink-50",
                    )}
                  >
                    {formatDuelSeconds(seconds)}
                  </button>
                ))}
              </div>
            </fieldset>

            <p className="text-xs text-ink-500">
              {DUEL_QUESTIONS} questões iguais para os dois. Cada questão fecha quando os
              dois respondem ou o tempo acaba. Empatou? Morte súbita: quem errar sozinho
              perde. O convite vale 10 minutos.
            </p>
          </div>

          {error ? (
            <p role="alert" className="mt-2 text-xs text-red-700">
              {error}
            </p>
          ) : null}

          <Button
            className="mt-3 w-full"
            size="sm"
            disabled={sending || !duelCourse}
            onClick={() => void submitDuel()}
          >
            {sending ? "Enviando..." : "Mandar desafio ⚔️"}
          </Button>
        </section>
      ) : null}

      {panel === "session" || panel === "invite" ? (
        <section
          aria-label={panel === "session" ? "Compartilhar sessão" : "Convidar para estudar"}
          className="absolute bottom-full left-0 z-30 mb-2 w-[min(22rem,calc(100vw-1.5rem))] rounded-2xl bg-surface p-4 shadow-xl ring-1 ring-ink-200"
        >
          <div className="mb-3 flex items-center justify-between">
            <h2 className="text-sm font-semibold text-ink-900">
              {panel === "session" ? "Compartilhar sessão" : `Convidar ${otherFirstName}`}
            </h2>
            <button
              type="button"
              className="text-xs font-medium text-link-700 hover:underline"
              onClick={() => open("menu")}
            >
              Voltar
            </button>
          </div>

          {panel === "session" ? (
            sessions === null ? (
              <p className="py-4 text-center text-sm text-ink-500">
                {sessionsFailed ? (
                  <>
                    Não foi possível carregar.{" "}
                    <button
                      type="button"
                      className="font-medium text-link-700 hover:underline"
                      onClick={() => void loadSessions()}
                    >
                      Tentar de novo
                    </button>
                  </>
                ) : (
                  "Carregando..."
                )}
              </p>
            ) : sessions.length === 0 ? (
              <p className="py-4 text-center text-sm text-ink-500">
                Você ainda não concluiu nenhuma sessão. Use o cronômetro e volte aqui.
              </p>
            ) : (
              <ul className="max-h-52 space-y-1 overflow-y-auto" role="radiogroup">
                {sessions.map((session) => (
                  <li key={session.id}>
                    <label
                      className={cn(
                        "flex cursor-pointer items-center gap-3 rounded-xl px-3 py-2 text-sm ring-1 ring-inset transition-colors",
                        session.id === sessionId
                          ? "bg-brand-50 ring-brand-500"
                          : "ring-transparent hover:bg-ink-50",
                      )}
                    >
                      <input
                        type="radio"
                        name="shared-session"
                        className="accent-brand-600"
                        checked={session.id === sessionId}
                        onChange={() => setSessionId(session.id)}
                      />
                      <span className="min-w-0 flex-1">
                        <span className="block truncate font-medium text-ink-900">
                          {session.subjectName ?? "Estudo livre"}
                        </span>
                        <span className="block text-xs text-ink-500">
                          {new Intl.DateTimeFormat("pt-BR", {
                            day: "numeric",
                            month: "short",
                            hour: "2-digit",
                            minute: "2-digit",
                          }).format(new Date(session.startedAt))}
                        </span>
                      </span>
                      <span className="font-semibold tabular-nums text-ink-800">
                        {formatDuration(session.durationSeconds)}
                      </span>
                    </label>
                  </li>
                ))}
              </ul>
            )
          ) : (
            <div className="space-y-3">
              <label className="block text-xs font-medium text-ink-600">
                Matéria
                <Select
                  className="mt-1 h-10"
                  value={subjectId}
                  onChange={(event) => setSubjectId(event.target.value)}
                >
                  <option value="">Qualquer matéria</option>
                  {mine.length > 0 ? (
                    <optgroup label="Minhas matérias">
                      {mine.map((subject) => (
                        <option key={subject.id} value={subject.id}>
                          {subject.name}
                        </option>
                      ))}
                    </optgroup>
                  ) : null}
                  <optgroup label={mine.length > 0 ? "Outras" : "Matérias"}>
                    {others.map((subject) => (
                      <option key={subject.id} value={subject.id}>
                        {subject.name}
                      </option>
                    ))}
                  </optgroup>
                </Select>
              </label>

              <fieldset>
                <legend className="text-xs font-medium text-ink-600">Quando</legend>
                <div className="mt-1 grid grid-cols-2 gap-2">
                  {(["now", "later"] as const).map((mode) => (
                    <button
                      key={mode}
                      type="button"
                      aria-pressed={whenMode === mode}
                      onClick={() => setWhenMode(mode)}
                      className={cn(
                        "h-9 rounded-xl text-sm font-medium ring-1 ring-inset transition-colors",
                        whenMode === mode
                          ? "bg-ink-900 text-ink-50 ring-ink-900"
                          : "text-ink-700 ring-ink-200 hover:bg-ink-50",
                      )}
                    >
                      {mode === "now" ? "Agora" : "Marcar horário"}
                    </button>
                  ))}
                </div>
                {whenMode === "later" ? (
                  <Input
                    type="datetime-local"
                    aria-label="Dia e hora"
                    className="mt-2 h-10"
                    value={when}
                    min={toLocalInput(new Date())}
                    onChange={(event) => setWhen(event.target.value)}
                  />
                ) : null}
              </fieldset>
            </div>
          )}

          <label className="mt-3 block text-xs font-medium text-ink-600">
            Recado (opcional)
            <Input
              className="mt-1 h-10"
              value={note}
              maxLength={MAX_MESSAGE_NOTE}
              placeholder={
                panel === "session" ? "Ex.: rendeu hoje!" : "Ex.: na biblioteca do CT?"
              }
              onChange={(event) => setNote(event.target.value)}
            />
          </label>

          {error ? (
            <p role="alert" className="mt-2 text-xs text-red-700">
              {error}
            </p>
          ) : null}

          <Button
            className="mt-3 w-full"
            size="sm"
            disabled={sending || (panel === "session" && !sessionId)}
            onClick={() => void submit()}
          >
            {sending
              ? "Enviando..."
              : panel === "session"
                ? "Compartilhar"
                : "Enviar convite"}
          </Button>
        </section>
      ) : null}
    </div>
  );
}

function MenuItem({
  title,
  hint,
  icon,
  onClick,
}: {
  title: string;
  hint: string;
  icon: React.ReactNode;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      role="menuitem"
      onClick={onClick}
      className="flex w-full items-center gap-3 rounded-xl px-2.5 py-2 text-left hover:bg-ink-100"
    >
      <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-brand-50 text-brand-700">
        <svg
          viewBox="0 0 24 24"
          className="size-5"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden
        >
          {icon}
        </svg>
      </span>
      <span className="min-w-0">
        <span className="block text-sm font-medium text-ink-900">{title}</span>
        <span className="block text-xs text-ink-500">{hint}</span>
      </span>
    </button>
  );
}
