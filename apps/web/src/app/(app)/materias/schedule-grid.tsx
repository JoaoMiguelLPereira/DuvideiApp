"use client";

import { useRouter } from "next/navigation";
import { useEffect, useRef, useState, type FormEvent } from "react";

import {
  gridHours,
  MAX_ROOM,
  minutesOf,
  WEEKDAY_NAMES,
} from "@respondeaki/core";

import { Alert } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ConfirmButton } from "@/components/ui/confirm-button";
import { Input, Label, Select } from "@/components/ui/form";
import { cn } from "@/lib/utils";
import type { ClassSlotEntry } from "@/server/class-slots";
import type { EnrolledSubject } from "@/server/enrollments";
import { XIcon } from "@/components/ui/icons";

/** Cor da borda de cada matéria; o nome aparece sempre, a cor só ajuda. */
const COLORS = [
  "var(--series-1)",
  "var(--series-2)",
  "var(--series-3)",
  "var(--series-4)",
  "var(--series-5)",
  "var(--series-6)",
  "var(--series-7)",
  "var(--series-8)",
];

const HOUR_HEIGHT = 44; // px
/** Segunda a sábado; domingo só aparece se houver aula. */
const WEEK = [1, 2, 3, 4, 5, 6];

type Draft = { slot: ClassSlotEntry | null; weekday: number; startTime: string };

function hourLabel(hour: number): string {
  return `${String(hour).padStart(2, "0")}:00`;
}

export function ScheduleGrid({
  term,
  enrolled,
  slots,
}: {
  term: string;
  enrolled: EnrolledSubject[];
  slots: ClassSlotEntry[];
}) {
  const router = useRouter();
  const [draft, setDraft] = useState<Draft | null>(null);
  const [removing, setRemoving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [showFullGrid, setShowFullGrid] = useState(false);
  const [mobileDay, setMobileDay] = useState<number>(() => {
    const today = new Date().getDay();
    return slots.some((slot) => slot.weekday === today) || WEEK.includes(today)
      ? today
      : 1;
  });

  async function remove(slot: ClassSlotEntry) {
    setRemoving(true);
    setError(null);
    try {
      await send(`/api/class-slots/${slot.id}`, "DELETE");
      if (draft?.slot?.id === slot.id) setDraft(null);
      router.refresh();
    } catch (removeError) {
      setError(messageOf(removeError));
    } finally {
      setRemoving(false);
    }
  }

  if (enrolled.length === 0) {
    return (
      <p className="text-sm text-ink-500">
        Adicione as matérias do período acima para montar a grade.
      </p>
    );
  }

  const colors = new Map(
    enrolled.map((item, index) => [item.id, COLORS[index % COLORS.length]]),
  );
  const days = slots.some((slot) => slot.weekday === 0) ? [...WEEK, 0] : WEEK;
  const { from, to } = gridHours(slots);
  const hours = Array.from({ length: to - from }, (_, index) => from + index);
  const top = (time: string) =>
    ((minutesOf(time) - from * 60) / 60) * HOUR_HEIGHT;

  const activeMobileDay = days.includes(mobileDay) ? mobileDay : days[0];
  const daySlots = slots
    .filter((slot) => slot.weekday === activeMobileDay)
    .sort((a, b) => minutesOf(a.startTime) - minutesOf(b.startTime));

  return (
    <div className="space-y-4">
      {error ? <Alert tone="error">{error}</Alert> : null}

      {draft ? (
        <SlotForm
          key={draft.slot?.id ?? `${draft.weekday}-${draft.startTime}`}
          term={term}
          enrolled={enrolled}
          draft={draft}
          onClose={() => setDraft(null)}
        />
      ) : (
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-3">
            <Button
              size="sm"
              onClick={() =>
                setDraft({
                  slot: null,
                  weekday: activeMobileDay,
                  startTime: "08:00",
                })
              }
            >
              + Adicionar aula
            </Button>
            <p className="hidden text-xs text-ink-400 md:block">
              Ou clique num horário da grade. Clique numa aula para editar, ou
              no × para apagar.
            </p>
          </div>
          <Button
            size="xs"
            variant="ghost"
            className="md:hidden"
            onClick={() => setShowFullGrid((current) => !current)}
          >
            {showFullGrid ? "Ver por dia" : "Grade completa"}
          </Button>
        </div>
      )}

      {/* no celular, dia por dia cabe sem rolar para o lado */}
      {!showFullGrid ? (
        <div className="space-y-3 md:hidden">
          <div
            role="tablist"
            aria-label="Dia da semana"
            className="-mx-1 flex gap-1.5 overflow-x-auto px-1 pb-1 [scrollbar-width:none]"
          >
            {days.map((day) => {
              const selected = day === activeMobileDay;
              const count = slots.filter((slot) => slot.weekday === day).length;
              return (
                <button
                  key={day}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setMobileDay(day)}
                  className={cn(
                    "flex min-h-10 shrink-0 items-center gap-1.5 rounded-xl px-3.5 text-sm font-medium transition-colors",
                    selected
                      ? "bg-ink-900 text-surface"
                      : "bg-ink-50 text-ink-600 ring-1 ring-ink-200/80 hover:bg-ink-100",
                  )}
                >
                  <span>{WEEKDAY_NAMES[day]}</span>
                  {count > 0 ? (
                    <span
                      className={cn(
                        "text-xs tabular-nums",
                        selected ? "text-surface/75" : "text-ink-400",
                      )}
                    >
                      {count}
                    </span>
                  ) : null}
                </button>
              );
            })}
          </div>

          {daySlots.length === 0 ? (
            <div className="rounded-xl bg-ink-50 p-4 text-center ring-1 ring-ink-200/70">
              <p className="text-sm text-ink-500">
                Sem aulas em {WEEKDAY_NAMES[activeMobileDay]}.
              </p>
              <Button
                size="sm"
                variant="secondary"
                className="mt-3"
                onClick={() =>
                  setDraft({
                    slot: null,
                    weekday: activeMobileDay,
                    startTime: "08:00",
                  })
                }
              >
                + Adicionar aula neste dia
              </Button>
            </div>
          ) : (
            <ul className="space-y-2">
              {daySlots.map((slot) => (
                <li
                  key={slot.id}
                  className={cn(
                    "flex items-center gap-3 rounded-xl bg-ink-50 p-3 ring-1 ring-ink-200/70",
                    draft?.slot?.id === slot.id && "ring-2 ring-brand-500",
                  )}
                >
                  <span
                    aria-hidden
                    className="h-10 w-1.5 shrink-0 rounded-full"
                    style={{ backgroundColor: colors.get(slot.subjectId) }}
                  />
                  <button
                    type="button"
                    onClick={() =>
                      setDraft({
                        slot,
                        weekday: slot.weekday,
                        startTime: slot.startTime,
                      })
                    }
                    className="min-w-0 flex-1 text-left"
                  >
                    <span className="block truncate text-sm font-semibold text-ink-900">
                      {slot.subjectName}
                    </span>
                    <span className="mt-0.5 block text-xs tabular-nums text-ink-500">
                      {slot.startTime}–{slot.endTime}
                      {slot.room ? ` · ${slot.room}` : ""}
                    </span>
                  </button>
                  <ConfirmButton
                    variant="ghost"
                    size="sm"
                    disabled={removing}
                    aria-label={`Apagar ${slot.subjectName}, ${WEEKDAY_NAMES[slot.weekday]} às ${slot.startTime}`}
                    confirmLabel="Apagar?"
                    onConfirm={() => void remove(slot)}
                  >
                    Apagar
                  </ConfirmButton>
                </li>
              ))}
            </ul>
          )}
        </div>
      ) : null}

      <div
        className={cn(
          "overflow-x-auto",
          showFullGrid ? "block" : "hidden md:block",
        )}
      >
        <div className="min-w-[40rem]">
          <div
            className="grid"
            style={{ gridTemplateColumns: `3rem repeat(${days.length}, 1fr)` }}
          >
            <span />
            {days.map((day) => (
              <p
                key={day}
                className="pb-2 text-center text-xs font-medium text-ink-600"
              >
                {WEEKDAY_NAMES[day]}
              </p>
            ))}

            <div>
              {hours.map((hour) => (
                <p
                  key={hour}
                  className="pr-2 text-right text-[0.7rem] leading-none text-ink-400"
                  style={{ height: HOUR_HEIGHT }}
                >
                  {hourLabel(hour)}
                </p>
              ))}
            </div>

            {days.map((day) => (
              <div
                key={day}
                className="relative border-l border-ink-100"
                style={{ height: hours.length * HOUR_HEIGHT }}
              >
                {hours.map((hour) => (
                  <button
                    key={hour}
                    type="button"
                    aria-label={`Adicionar aula ${WEEKDAY_NAMES[day]} às ${hourLabel(hour)}`}
                    onClick={() =>
                      setDraft({
                        slot: null,
                        weekday: day,
                        startTime: hourLabel(hour),
                      })
                    }
                    className="block w-full border-t border-ink-100 transition-colors hover:bg-brand-50"
                    style={{ height: HOUR_HEIGHT }}
                  />
                ))}

                {slots
                  .filter((slot) => slot.weekday === day)
                  .map((slot) => (
                    <div
                      key={slot.id}
                      className="absolute inset-x-0.5"
                      style={{
                        top: top(slot.startTime) + 1,
                        height: Math.max(
                          20,
                          top(slot.endTime) - top(slot.startTime) - 2,
                        ),
                      }}
                    >
                      <button
                        type="button"
                        onClick={() =>
                          setDraft({
                            slot,
                            weekday: slot.weekday,
                            startTime: slot.startTime,
                          })
                        }
                        title={`${slot.subjectName}, ${slot.startTime} às ${slot.endTime}${slot.room ? `, ${slot.room}` : ""}`}
                        className={cn(
                          "flex size-full flex-col overflow-hidden rounded-md border-l-4 bg-ink-50 py-1 pl-1.5 pr-6 text-left shadow-sm ring-1 ring-ink-200/70 transition-colors hover:bg-ink-100",
                          draft?.slot?.id === slot.id && "ring-2 ring-brand-500",
                        )}
                        style={{ borderLeftColor: colors.get(slot.subjectId) }}
                      >
                        <span className="block truncate text-xs font-semibold leading-tight text-ink-900">
                          {slot.subjectName}
                        </span>
                        <span className="block truncate text-[0.7rem] leading-tight text-ink-500">
                          {slot.startTime}–{slot.endTime}
                        </span>
                        {slot.room ? (
                          <span className="block truncate text-[0.7rem] leading-tight text-ink-500">
                            {slot.room}
                          </span>
                        ) : null}
                      </button>
                      <ConfirmButton
                        variant="ghost"
                        size="xs"
                        disabled={removing}
                        className="absolute right-0 top-0"
                        aria-label={`Apagar ${slot.subjectName}, ${WEEKDAY_NAMES[slot.weekday]} às ${slot.startTime}`}
                        confirmLabel="Apagar?"
                        onConfirm={() => void remove(slot)}
                      >
                        <XIcon className="size-3.5" />
                      </ConfirmButton>
                    </div>
                  ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

async function send(url: string, method: string, body?: unknown) {
  const response = await fetch(url, {
    method,
    headers: { "Content-Type": "application/json" },
    body: body === undefined ? undefined : JSON.stringify(body),
  });
  if (!response.ok) {
    const data = (await response.json().catch(() => null)) as {
      error?: string;
    } | null;
    throw new Error(data?.error ?? "Não foi possível salvar.");
  }
}

function messageOf(error: unknown): string {
  return error instanceof Error ? error.message : "Erro inesperado.";
}

function SlotForm({
  term,
  enrolled,
  draft,
  onClose,
}: {
  term: string;
  enrolled: EnrolledSubject[];
  draft: Draft;
  onClose: () => void;
}) {
  const router = useRouter();
  const { slot } = draft;
  const [subjectId, setSubjectId] = useState(
    slot?.subjectId ?? enrolled[0]?.id ?? "",
  );
  const [weekdays, setWeekdays] = useState([draft.weekday]);
  const [startTime, setStartTime] = useState(draft.startTime);
  const [endTime, setEndTime] = useState(
    slot?.endTime ??
      // 2 horas, o comum em aula de faculdade, sem passar do dia
      hourLabel(Math.min(23, Math.floor(minutesOf(draft.startTime) / 60) + 2)),
  );
  const [room, setRoom] = useState(slot?.room ?? "");
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const formRef = useRef<HTMLFormElement>(null);

  // a aula clicada pode estar longe: traz o formulário para a tela
  useEffect(() => {
    formRef.current?.scrollIntoView({ block: "nearest" });
  }, []);

  async function run(url: string, method: string, body?: unknown) {
    setPending(true);
    setError(null);

    try {
      await send(url, method, body);
      router.refresh();
      onClose();
    } catch (requestError) {
      setError(messageOf(requestError));
      setPending(false);
    }
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const common = { subjectId, startTime, endTime, room: room.trim() || null };

    void (slot
      ? run(`/api/class-slots/${slot.id}`, "PATCH", {
          ...common,
          weekday: weekdays[0],
        })
      : run("/api/class-slots", "POST", { ...common, term, weekdays }));
  }

  function toggleDay(day: number) {
    // editando, a aula é uma só: escolher um dia troca o outro
    if (slot) {
      setWeekdays([day]);
      return;
    }
    setWeekdays((current) =>
      current.includes(day)
        ? current.filter((item) => item !== day)
        : [...current, day],
    );
  }

  return (
    <form
      ref={formRef}
      onSubmit={submit}
      className="scroll-mt-20 space-y-4 rounded-xl bg-ink-50 p-4 ring-1 ring-ink-200/70"
    >
      <h3 className="text-sm font-semibold text-ink-900">
        {slot
          ? `Editar ${slot.subjectName}, ${WEEKDAY_NAMES[slot.weekday]} às ${slot.startTime}`
          : "Nova aula"}
      </h3>
      {error ? <Alert tone="error">{error}</Alert> : null}

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <Label htmlFor="slot-subject">Matéria</Label>
          <Select
            id="slot-subject"
            value={subjectId}
            onChange={(event) => setSubjectId(event.target.value)}
          >
            {enrolled.map((item) => (
              <option key={item.id} value={item.id}>
                {item.name}
              </option>
            ))}
          </Select>
        </div>
        <div>
          <Label htmlFor="slot-room">Sala (opcional)</Label>
          <Input
            id="slot-room"
            maxLength={MAX_ROOM}
            value={room}
            onChange={(event) => setRoom(event.target.value)}
            placeholder="Ex.: Bloco A, 201"
          />
        </div>
      </div>

      <fieldset>
        <legend className="mb-1.5 text-sm font-medium text-ink-700">
          {slot ? "Dia" : "Dias"}
        </legend>
        <div className="flex flex-wrap gap-2">
          {[...WEEK, 0].map((day) => (
            <button
              key={day}
              type="button"
              aria-pressed={weekdays.includes(day)}
              onClick={() => toggleDay(day)}
              className={cn(
                "min-h-9 rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors",
                weekdays.includes(day)
                  ? "bg-ink-900 text-surface"
                  : "bg-surface text-ink-600 ring-1 ring-ink-200 hover:bg-ink-100",
              )}
            >
              {WEEKDAY_NAMES[day]}
            </button>
          ))}
        </div>
      </fieldset>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <Label htmlFor="slot-start">Começa</Label>
          <Input
            id="slot-start"
            type="time"
            required
            value={startTime}
            onChange={(event) => setStartTime(event.target.value)}
          />
        </div>
        <div>
          <Label htmlFor="slot-end">Termina</Label>
          <Input
            id="slot-end"
            type="time"
            required
            value={endTime}
            onChange={(event) => setEndTime(event.target.value)}
          />
        </div>
      </div>

      <div className="flex flex-wrap gap-2">
        <Button
          type="submit"
          size="sm"
          disabled={pending || weekdays.length === 0}
        >
          {pending ? "Salvando..." : slot ? "Salvar" : "Adicionar aula"}
        </Button>
        <Button size="sm" variant="ghost" disabled={pending} onClick={onClose}>
          Cancelar
        </Button>
        {slot ? (
          <ConfirmButton
            size="sm"
            variant="secondary"
            disabled={pending}
            confirmLabel="Apagar mesmo?"
            onConfirm={() =>
              void run(`/api/class-slots/${slot.id}`, "DELETE")
            }
          >
            Apagar esta aula
          </ConfirmButton>
        ) : null}
      </div>
    </form>
  );
}
