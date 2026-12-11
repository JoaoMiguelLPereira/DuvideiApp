"use client";

import { useRouter } from "next/navigation";
import { useEffect, useRef, useState, type FormEvent } from "react";

import {
  gridHours,
  MAX_ACTIVITY_TITLE,
  MAX_ROOM,
  minutesOf,
  WEEKDAY_NAMES,
} from "@respondeaki/core";

import { SubjectSelect, type SubjectChoice } from "@/components/subject-select";
import { Alert } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ConfirmButton } from "@/components/ui/confirm-button";
import { Input, Label } from "@/components/ui/form";
import { cn } from "@/lib/utils";
import type {
  ClassSlotEntry,
  ScheduleActivityEntry,
} from "@/server/class-slots";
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
/** Segunda a sábado; domingo só aparece se houver algo nele. */
const WEEK = [1, 2, 3, 4, 5, 6];

/** Aula de uma matéria ou atividade livre, no formato que a grade desenha. */
type GridItem = {
  kind: "class" | "activity";
  id: string;
  label: string;
  weekday: number;
  startTime: string;
  endTime: string;
  place: string | null;
  /** só nas aulas */
  subjectId: string | null;
};

type Draft = {
  item: GridItem | null;
  kind: GridItem["kind"];
  weekday: number;
  startTime: string;
};

function hourLabel(hour: number): string {
  return `${String(hour).padStart(2, "0")}:00`;
}

function urlOf(item: GridItem): string {
  return item.kind === "class"
    ? `/api/class-slots/${item.id}`
    : `/api/schedule-activities/${item.id}`;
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

export function ScheduleGrid({
  term,
  enrolled,
  slots,
  activities,
  subjects,
}: {
  term: string;
  enrolled: EnrolledSubject[];
  slots: ClassSlotEntry[];
  activities: ScheduleActivityEntry[];
  /** matérias para escolher numa aula nova (dá para cadastrar outra ali) */
  subjects: SubjectChoice[];
}) {
  const router = useRouter();
  const [draft, setDraft] = useState<Draft | null>(null);
  const [removing, setRemoving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [showFullGrid, setShowFullGrid] = useState(false);

  const items: GridItem[] = [
    ...slots.map((slot) => ({
      kind: "class" as const,
      id: slot.id,
      label: slot.subjectName,
      weekday: slot.weekday,
      startTime: slot.startTime,
      endTime: slot.endTime,
      place: slot.room,
      subjectId: slot.subjectId,
    })),
    ...activities.map((activity) => ({
      kind: "activity" as const,
      id: activity.id,
      label: activity.title,
      weekday: activity.weekday,
      startTime: activity.startTime,
      endTime: activity.endTime,
      place: activity.place,
      subjectId: null,
    })),
  ];

  const [mobileDay, setMobileDay] = useState<number>(() => {
    const today = new Date().getDay();
    return items.some((item) => item.weekday === today) || WEEK.includes(today)
      ? today
      : 1;
  });

  async function remove(item: GridItem) {
    setRemoving(true);
    setError(null);
    try {
      await send(urlOf(item), "DELETE");
      if (draft?.item?.id === item.id) setDraft(null);
      router.refresh();
    } catch (removeError) {
      setError(messageOf(removeError));
    } finally {
      setRemoving(false);
    }
  }

  async function unenroll(subject: EnrolledSubject) {
    setRemoving(true);
    setError(null);
    try {
      await send("/api/enrollments", "DELETE", { subjectId: subject.id, term });
      router.refresh();
    } catch (removeError) {
      setError(messageOf(removeError));
    } finally {
      setRemoving(false);
    }
  }

  const colors = new Map(
    enrolled.map((item, index) => [item.id, COLORS[index % COLORS.length]]),
  );
  const colorOf = (item: GridItem) =>
    item.subjectId ? colors.get(item.subjectId) : undefined;

  const days = items.some((item) => item.weekday === 0) ? [...WEEK, 0] : WEEK;
  const { from, to } = gridHours(items);
  const hours = Array.from({ length: to - from }, (_, index) => from + index);
  const top = (time: string) =>
    ((minutesOf(time) - from * 60) / 60) * HOUR_HEIGHT;

  const activeMobileDay = days.includes(mobileDay) ? mobileDay : days[0];
  const dayItems = items
    .filter((item) => item.weekday === activeMobileDay)
    .sort((a, b) => minutesOf(a.startTime) - minutesOf(b.startTime));

  const startDraft = (
    kind: GridItem["kind"],
    weekday: number,
    startTime = "08:00",
  ) => setDraft({ item: null, kind, weekday, startTime });
  const editDraft = (item: GridItem) =>
    setDraft({
      item,
      kind: item.kind,
      weekday: item.weekday,
      startTime: item.startTime,
    });

  return (
    <div className="space-y-4">
      {error ? <Alert tone="error">{error}</Alert> : null}

      {enrolled.length > 0 ? (
        <ul className="flex flex-wrap gap-2" aria-label={`Matérias de ${term}`}>
          {enrolled.map((subject) => (
            <li
              key={subject.id}
              className="flex items-center gap-1.5 rounded-full bg-ink-100 py-1 pl-3 pr-1 text-xs font-medium text-ink-700"
            >
              <span
                aria-hidden
                className="size-2 rounded-full"
                style={{ backgroundColor: colors.get(subject.id) }}
              />
              {subject.name}
              <ConfirmButton
                variant="ghost"
                size="xs"
                disabled={removing}
                className="h-5 rounded-full px-1.5"
                aria-label={`Tirar ${subject.name} de ${term}`}
                confirmLabel="Tirar? Some da grade"
                onConfirm={() => void unenroll(subject)}
              >
                ×
              </ConfirmButton>
            </li>
          ))}
        </ul>
      ) : null}

      {draft ? (
        <ItemForm
          key={
            draft.item?.id ??
            `${draft.kind}-${draft.weekday}-${draft.startTime}`
          }
          term={term}
          subjects={subjects}
          draft={draft}
          onClose={() => setDraft(null)}
        />
      ) : (
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-2">
            <Button
              size="sm"
              onClick={() => startDraft("class", activeMobileDay)}
            >
              + Aula
            </Button>
            <Button
              size="sm"
              variant="secondary"
              onClick={() => startDraft("activity", activeMobileDay)}
            >
              + Outra atividade
            </Button>
            <p className="hidden text-xs text-ink-400 md:block">
              Ou clique num horário da grade. Estágio, academia, curso de
              idioma: tudo o que ocupa sua semana.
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

      {items.length === 0 && !draft ? (
        <p className="text-sm text-ink-500">
          Sua grade está vazia. Adicione as aulas de {term} (a matéria entra no
          período junto) e as outras atividades fixas da semana.
        </p>
      ) : null}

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
              const count = items.filter((item) => item.weekday === day).length;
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

          {dayItems.length === 0 ? (
            <div className="rounded-xl bg-ink-50 p-4 text-center ring-1 ring-ink-200/70">
              <p className="text-sm text-ink-500">
                Nada em {WEEKDAY_NAMES[activeMobileDay]}.
              </p>
            </div>
          ) : (
            <ul className="space-y-2">
              {dayItems.map((item) => (
                <li
                  key={item.id}
                  className={cn(
                    "flex items-center gap-3 rounded-xl p-3 ring-1",
                    item.kind === "activity"
                      ? "bg-violet-500/10 ring-violet-400/40"
                      : "bg-ink-50 ring-ink-200/70",
                    draft?.item?.id === item.id && "ring-2 ring-brand-500",
                  )}
                >
                  <span
                    aria-hidden
                    className={cn(
                      "h-10 w-1.5 shrink-0 rounded-full",
                      item.kind === "activity" && "bg-violet-500",
                    )}
                    style={{ backgroundColor: colorOf(item) }}
                  />
                  <button
                    type="button"
                    onClick={() => editDraft(item)}
                    className="min-w-0 flex-1 text-left"
                  >
                    <span className="block truncate text-sm font-semibold text-ink-900">
                      {item.label}
                    </span>
                    <span className="mt-0.5 block text-xs tabular-nums text-ink-500">
                      {item.kind === "activity" ? "Atividade · " : ""}
                      {item.startTime}–{item.endTime}
                      {item.place ? ` · ${item.place}` : ""}
                    </span>
                  </button>
                  <ConfirmButton
                    variant="ghost"
                    size="sm"
                    disabled={removing}
                    aria-label={`Apagar ${item.label}, ${WEEKDAY_NAMES[item.weekday]} às ${item.startTime}`}
                    confirmLabel="Apagar?"
                    onConfirm={() => void remove(item)}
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
                    aria-label={`Adicionar ${WEEKDAY_NAMES[day]} às ${hourLabel(hour)}`}
                    onClick={() => startDraft("class", day, hourLabel(hour))}
                    className="block w-full border-t border-ink-100 transition-colors hover:bg-brand-50"
                    style={{ height: HOUR_HEIGHT }}
                  />
                ))}

                {items
                  .filter((item) => item.weekday === day)
                  .map((item) => (
                    <div
                      key={item.id}
                      className="absolute inset-x-0.5"
                      style={{
                        top: top(item.startTime) + 1,
                        height: Math.max(
                          20,
                          top(item.endTime) - top(item.startTime) - 2,
                        ),
                      }}
                    >
                      <button
                        type="button"
                        onClick={() => editDraft(item)}
                        title={`${item.label}, ${item.startTime} às ${item.endTime}${item.place ? `, ${item.place}` : ""}`}
                        className={cn(
                          "flex size-full flex-col overflow-hidden rounded-md border-l-4 py-1 pl-1.5 pr-6 text-left shadow-sm ring-1 transition-colors",
                          item.kind === "activity"
                            ? "border-dashed border-violet-500 bg-violet-500/10 ring-violet-400/40 hover:bg-violet-500/20"
                            : "bg-ink-50 ring-ink-200/70 hover:bg-ink-100",
                          draft?.item?.id === item.id &&
                            "ring-2 ring-brand-500",
                        )}
                        style={{ borderLeftColor: colorOf(item) }}
                      >
                        <span className="block truncate text-xs font-semibold leading-tight text-ink-900">
                          {item.label}
                        </span>
                        <span className="block truncate text-[0.7rem] leading-tight text-ink-500">
                          {item.startTime}–{item.endTime}
                        </span>
                        {item.place ? (
                          <span className="block truncate text-[0.7rem] leading-tight text-ink-500">
                            {item.place}
                          </span>
                        ) : null}
                      </button>
                      <ConfirmButton
                        variant="ghost"
                        size="xs"
                        disabled={removing}
                        className="absolute right-0 top-0"
                        aria-label={`Apagar ${item.label}, ${WEEKDAY_NAMES[item.weekday]} às ${item.startTime}`}
                        confirmLabel="Apagar?"
                        onConfirm={() => void remove(item)}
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

      {activities.length > 0 ? (
        <p className="flex items-center gap-2 text-xs text-ink-400">
          <span
            aria-hidden
            className="h-3 w-3 rounded-sm border-l-4 border-dashed border-violet-500 bg-violet-500/10"
          />
          Atividades fora das aulas. O cronograma de estudos desvia delas
          também.
        </p>
      ) : null}
    </div>
  );
}

function ItemForm({
  term,
  subjects,
  draft,
  onClose,
}: {
  term: string;
  subjects: SubjectChoice[];
  draft: Draft;
  onClose: () => void;
}) {
  const router = useRouter();
  const { item } = draft;
  const [kind, setKind] = useState<GridItem["kind"]>(draft.kind);
  const [subjectId, setSubjectId] = useState(
    item?.subjectId ?? subjects.find((subject) => subject.mine)?.id ?? "",
  );
  const [title, setTitle] = useState(
    item?.kind === "activity" ? item.label : "",
  );
  const [weekdays, setWeekdays] = useState([draft.weekday]);
  const [startTime, setStartTime] = useState(draft.startTime);
  const [endTime, setEndTime] = useState(
    item?.endTime ??
      // 2 horas, o comum em aula de faculdade, sem passar do dia
      hourLabel(Math.min(23, Math.floor(minutesOf(draft.startTime) / 60) + 2)),
  );
  const [place, setPlace] = useState(item?.place ?? "");
  const [addingSubject, setAddingSubject] = useState(false);
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const formRef = useRef<HTMLFormElement>(null);

  // o item clicado pode estar longe: traz o formulário para a tela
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
    const times = { startTime, endTime };

    if (kind === "class") {
      if (!subjectId) {
        setError("Escolha a matéria.");
        return;
      }
      const common = { ...times, subjectId, room: place.trim() || null };
      void (item
        ? run(urlOf(item), "PATCH", { ...common, weekday: weekdays[0] })
        : run("/api/class-slots", "POST", { ...common, term, weekdays }));
      return;
    }

    const common = { ...times, title, place: place.trim() || null };
    void (item
      ? run(urlOf(item), "PATCH", { ...common, weekday: weekdays[0] })
      : run("/api/schedule-activities", "POST", { ...common, term, weekdays }));
  }

  function toggleDay(day: number) {
    // editando, o item é um só: escolher um dia troca o outro
    if (item) {
      setWeekdays([day]);
      return;
    }
    setWeekdays((current) =>
      current.includes(day)
        ? current.filter((value) => value !== day)
        : [...current, day],
    );
  }

  const noun = kind === "class" ? "aula" : "atividade";

  return (
    <form
      ref={formRef}
      onSubmit={submit}
      className="scroll-mt-20 space-y-4 rounded-xl bg-ink-50 p-4 ring-1 ring-ink-200/70"
    >
      <h3 className="text-sm font-semibold text-ink-900">
        {item
          ? `Editar ${item.label}, ${WEEKDAY_NAMES[item.weekday]} às ${item.startTime}`
          : kind === "class"
            ? "Nova aula"
            : "Nova atividade"}
      </h3>
      {error ? <Alert tone="error">{error}</Alert> : null}

      {item ? null : (
        <div
          role="radiogroup"
          aria-label="O que é"
          className="inline-flex rounded-full bg-surface p-0.5 ring-1 ring-ink-200"
        >
          {(
            [
              ["class", "Aula de matéria"],
              ["activity", "Outra atividade"],
            ] as const
          ).map(([value, label]) => (
            <button
              key={value}
              type="button"
              role="radio"
              aria-checked={kind === value}
              onClick={() => setKind(value)}
              className={cn(
                "rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors",
                kind === value
                  ? "bg-ink-900 text-surface"
                  : "text-ink-600 hover:bg-ink-100",
              )}
            >
              {label}
            </button>
          ))}
        </div>
      )}

      <div className="grid gap-4 sm:grid-cols-2">
        {kind === "class" ? (
          <div>
            <Label htmlFor="grid-subject">Matéria</Label>
            <SubjectSelect
              id="grid-subject"
              subjects={subjects}
              value={subjectId}
              onChange={setSubjectId}
              onAddingChange={setAddingSubject}
              placeholder="Escolha a matéria"
            />
          </div>
        ) : (
          <div>
            <Label htmlFor="grid-title">Atividade</Label>
            <Input
              id="grid-title"
              required
              autoFocus
              maxLength={MAX_ACTIVITY_TITLE}
              value={title}
              onChange={(event) => setTitle(event.target.value)}
              placeholder="Ex.: Estágio, Academia, Inglês"
            />
          </div>
        )}
        <div>
          <Label htmlFor="grid-place">
            {kind === "class" ? "Sala (opcional)" : "Lugar (opcional)"}
          </Label>
          <Input
            id="grid-place"
            maxLength={MAX_ROOM}
            value={place}
            onChange={(event) => setPlace(event.target.value)}
            placeholder={kind === "class" ? "Ex.: Bloco A, 201" : "Ex.: Centro"}
          />
        </div>
      </div>

      <fieldset>
        <legend className="mb-1.5 text-sm font-medium text-ink-700">
          {item ? "Dia" : "Dias"}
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
          <Label htmlFor="grid-start">Começa</Label>
          <Input
            id="grid-start"
            type="time"
            required
            value={startTime}
            onChange={(event) => setStartTime(event.target.value)}
          />
        </div>
        <div>
          <Label htmlFor="grid-end">Termina</Label>
          <Input
            id="grid-end"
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
          disabled={pending || addingSubject || weekdays.length === 0}
        >
          {pending ? "Salvando..." : item ? "Salvar" : `Adicionar ${noun}`}
        </Button>
        <Button size="sm" variant="ghost" disabled={pending} onClick={onClose}>
          Cancelar
        </Button>
        {item ? (
          <ConfirmButton
            size="sm"
            variant="secondary"
            disabled={pending}
            confirmLabel="Apagar mesmo?"
            onConfirm={() => void run(urlOf(item), "DELETE")}
          >
            Apagar esta {noun}
          </ConfirmButton>
        ) : null}
      </div>
    </form>
  );
}
