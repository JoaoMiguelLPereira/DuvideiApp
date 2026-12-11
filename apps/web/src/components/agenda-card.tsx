"use client";

import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";

import {
  addMonths,
  AGENDA_KINDS,
  agendaKindLabels,
  daysBetween,
  MAX_AGENDA_NOTES,
  MAX_AGENDA_TITLE,
  monthWeeks,
  relativeDay,
  type AgendaKindValue,
} from "@respondeaki/core";

import { SubjectSelect, type SubjectChoice } from "@/components/subject-select";
import { Alert, Badge, type BadgeVariant } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ConfirmButton } from "@/components/ui/confirm-button";
import { Input, Label, Select, Textarea } from "@/components/ui/form";
import { cn } from "@/lib/utils";
import type { AgendaEntry } from "@/server/agenda";
import { ChevronLeftIcon, ChevronRightIcon, XIcon } from "@/components/ui/icons";

const kindBadge: Record<AgendaKindValue, BadgeVariant> = {
  PROVA: "danger",
  TRABALHO: "warning",
  LISTA: "brand",
  OUTRO: "neutral",
};

const kindDot: Record<AgendaKindValue, string> = {
  PROVA: "bg-red-500",
  TRABALHO: "bg-amber-500",
  LISTA: "bg-brand-500",
  OUTRO: "bg-ink-400",
};

/** Skin premium dos lembretes: cartão com degradê e ícone por tipo. */
const premiumSkin: Record<AgendaKindValue, { card: string; icon: string }> = {
  PROVA: {
    card: "bg-gradient-to-r from-rose-500/15 via-rose-500/5 to-transparent ring-rose-400/40",
    icon: "📝",
  },
  TRABALHO: {
    card: "bg-gradient-to-r from-amber-500/15 via-amber-500/5 to-transparent ring-amber-400/40",
    icon: "📂",
  },
  LISTA: {
    card: "bg-gradient-to-r from-brand-500/15 via-brand-500/5 to-transparent ring-brand-400/40",
    icon: "✏️",
  },
  OUTRO: {
    card: "bg-gradient-to-r from-violet-500/15 via-violet-500/5 to-transparent ring-violet-400/40",
    icon: "📌",
  },
};

const WEEKDAYS = ["dom", "seg", "ter", "qua", "qui", "sex", "sáb"];

function formatDay(date: string, options: Intl.DateTimeFormatOptions): string {
  return new Intl.DateTimeFormat("pt-BR", { ...options, timeZone: "UTC" }).format(
    new Date(`${date}T00:00:00Z`),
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

export function AgendaCard({
  items,
  subjects,
  today,
  premium = false,
}: {
  items: AgendaEntry[];
  subjects: SubjectChoice[];
  today: string;
  /** lembretes com a skin premium */
  premium?: boolean;
}) {
  const [month, setMonth] = useState(today.slice(0, 7));
  const [selectedDay, setSelectedDay] = useState<string | null>(null);
  /** null: fechado; "new": novo; senão, o compromisso em edição. */
  const [editing, setEditing] = useState<AgendaEntry | "new" | null>(null);

  const pending = items.filter((item) => !item.done);
  const groups = selectedDay
    ? [
        {
          title: formatDay(selectedDay, {
            weekday: "long",
            day: "numeric",
            month: "long",
          }),
          items: items.filter((item) => item.date === selectedDay),
        },
      ]
    : [
        { title: "Atrasados", items: pending.filter((i) => i.date < today) },
        { title: "Próximos", items: pending.filter((i) => i.date >= today) },
      ].filter((group) => group.items.length > 0);

  return (
    <div className="grid gap-6 md:grid-cols-[17rem_1fr]">
      <Calendar
        month={month}
        onMonthChange={setMonth}
        today={today}
        items={items}
        selected={selectedDay}
        onSelect={(day) =>
          setSelectedDay((current) => (current === day ? null : day))
        }
      />

      <div className="min-w-0 space-y-4">
        {editing ? (
          <AgendaForm
            key={editing === "new" ? `new-${selectedDay}` : editing.id}
            item={editing === "new" ? null : editing}
            defaultDate={selectedDay ?? today}
            subjects={subjects}
            onClose={() => setEditing(null)}
          />
        ) : (
          <div className="flex flex-wrap items-center gap-2">
            <Button size="sm" onClick={() => setEditing("new")}>
              + Adicionar
            </Button>
            {selectedDay ? (
              <Button
                size="sm"
                variant="ghost"
                onClick={() => setSelectedDay(null)}
              >
                Ver tudo
              </Button>
            ) : null}
          </div>
        )}

        {groups.length === 0 ? (
          <p className="py-4 text-sm text-ink-500">
            Nada marcado. Adicione sua próxima prova ou trabalho.
          </p>
        ) : (
          groups.map((group) => (
            <section key={group.title}>
              <h3 className="text-xs font-medium uppercase tracking-wide text-ink-400">
                {group.title}
              </h3>
              {group.items.length === 0 ? (
                <p className="py-3 text-sm text-ink-500">
                  Nada marcado neste dia.
                </p>
              ) : (
                <ul
                  className={cn(
                    "max-h-96 overflow-y-auto",
                    premium ? "space-y-2 py-2" : "divide-y divide-ink-100",
                  )}
                >
                  {group.items.map((item) => (
                    <AgendaRow
                      key={item.id}
                      item={item}
                      today={today}
                      premium={premium}
                      onEdit={() => setEditing(item)}
                    />
                  ))}
                </ul>
              )}
            </section>
          ))
        )}
      </div>
    </div>
  );
}

function Calendar({
  month,
  onMonthChange,
  today,
  items,
  selected,
  onSelect,
}: {
  month: string;
  onMonthChange: (month: string) => void;
  today: string;
  items: AgendaEntry[];
  selected: string | null;
  onSelect: (day: string) => void;
}) {
  const byDay = new Map<string, AgendaEntry[]>();
  for (const item of items) {
    byDay.set(item.date, [...(byDay.get(item.date) ?? []), item]);
  }

  return (
    <div className="w-full md:max-w-72">
      <div className="flex items-center justify-between">
        <Button
          size="sm"
          variant="ghost"
          aria-label="Mês anterior"
          onClick={() => onMonthChange(addMonths(month, -1))}
        >
          <ChevronLeftIcon className="size-4" />
        </Button>
        <p className="text-sm font-medium text-ink-800">
          {formatDay(`${month}-01`, { month: "long", year: "numeric" })}
        </p>
        <Button
          size="sm"
          variant="ghost"
          aria-label="Próximo mês"
          onClick={() => onMonthChange(addMonths(month, 1))}
        >
          <ChevronRightIcon className="size-4" />
        </Button>
      </div>

      <div className="mt-2 grid grid-cols-7 gap-1 text-center">
        {WEEKDAYS.map((name) => (
          <span key={name} className="text-[0.7rem] text-ink-400">
            {name}
          </span>
        ))}
        {monthWeeks(month)
          .flat()
          .map((day) => {
            const marked = (byDay.get(day) ?? []).filter((item) => !item.done);
            const label = formatDay(day, { day: "numeric", month: "long" });

            return (
              <button
                key={day}
                type="button"
                aria-pressed={day === selected}
                aria-label={
                  marked.length > 0
                    ? `${label}: ${marked.length} ${marked.length === 1 ? "compromisso" : "compromissos"}`
                    : label
                }
                onClick={() => onSelect(day)}
                className={cn(
                  "flex h-11 flex-col items-center justify-center rounded-lg text-xs transition-colors md:h-9",
                  day === selected
                    ? "bg-ink-900 text-surface"
                    : day === today
                      ? "bg-brand-50 font-semibold text-link-700 hover:bg-brand-100"
                      : day.startsWith(month)
                        ? "text-ink-700 hover:bg-ink-100"
                        : "text-ink-300 hover:bg-ink-100",
                )}
              >
                {Number(day.slice(8))}
                <span className="flex h-1.5 gap-0.5" aria-hidden>
                  {marked.slice(0, 3).map((item) => (
                    <span
                      key={item.id}
                      className={cn("size-1.5 rounded-full", kindDot[item.kind])}
                    />
                  ))}
                </span>
              </button>
            );
          })}
      </div>

      <ul className="mt-3 flex flex-wrap gap-x-3 gap-y-1" aria-label="Legenda">
        {AGENDA_KINDS.map((kind) => (
          <li
            key={kind}
            className="flex items-center gap-1.5 text-xs text-ink-500"
          >
            <span
              aria-hidden
              className={cn("size-1.5 rounded-full", kindDot[kind])}
            />
            {agendaKindLabels[kind]}
          </li>
        ))}
      </ul>
    </div>
  );
}

function AgendaRow({
  item,
  today,
  premium,
  onEdit,
}: {
  item: AgendaEntry;
  today: string;
  premium: boolean;
  onEdit: () => void;
}) {
  const router = useRouter();
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function run(action: () => Promise<void>) {
    setPending(true);
    setError(null);
    try {
      await action();
      router.refresh();
    } catch (requestError) {
      setError(messageOf(requestError));
    } finally {
      setPending(false);
    }
  }

  const days = daysBetween(today, item.date);

  const skin = premium ? premiumSkin[item.kind] : null;

  return (
    <li
      className={cn(
        skin
          ? cn("rounded-xl px-3 py-3 ring-1 ring-inset", skin.card, item.done && "opacity-60")
          : "py-3",
      )}
    >
      <div className="flex flex-wrap items-start gap-x-3 gap-y-2 sm:flex-nowrap">
        <input
          type="checkbox"
          checked={item.done}
          disabled={pending}
          onChange={(event) => {
            const done = event.target.checked;
            void run(() => send(`/api/agenda/${item.id}`, "PATCH", { done }));
          }}
          aria-label={`Concluir ${item.title}`}
          className="mt-1 size-5 shrink-0 rounded accent-brand-600 sm:mt-0.5 sm:size-4"
        />

        <div className="min-w-0 flex-1">
          <p
            className={cn(
              "break-words text-sm font-medium",
              item.done ? "text-ink-400 line-through" : "text-ink-900",
            )}
          >
            {skin ? (
              <span aria-hidden className="mr-1.5">
                {skin.icon}
              </span>
            ) : null}
            {item.title}
          </p>
          <div className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-ink-500">
            <Badge variant={kindBadge[item.kind]}>
              {agendaKindLabels[item.kind]}
            </Badge>
            {item.subject ? <span>{item.subject.name}</span> : null}
            <span>
              {formatDay(item.date, {
                weekday: "short",
                day: "2-digit",
                month: "2-digit",
              })}
              {item.time ? ` às ${item.time}` : ""}
            </span>
            {item.done ? null : (
              <span
                className={cn(
                  "font-medium",
                  days < 0
                    ? "text-danger-600"
                    : days <= 2
                      ? "text-amber-700"
                      : "text-ink-500",
                )}
              >
                {relativeDay(today, item.date)}
              </span>
            )}
          </div>
          {item.notes ? (
            <p className="mt-1 whitespace-pre-line break-words text-xs text-ink-500">
              {item.notes}
            </p>
          ) : null}
          {error ? (
            <p role="alert" className="mt-1 text-xs text-danger-600">
              {error}
            </p>
          ) : null}
        </div>

        <div className="ml-8 flex shrink-0 items-center gap-1 sm:ml-0">
          <Button size="sm" variant="ghost" disabled={pending} onClick={onEdit}>
            Editar
          </Button>
          <ConfirmButton
            size="sm"
            variant="ghost"
            disabled={pending}
            aria-label={`Apagar ${item.title}`}
            confirmLabel="Apagar?"
            onConfirm={() =>
              void run(() => send(`/api/agenda/${item.id}`, "DELETE"))
            }
          >
            <XIcon className="size-4" />
          </ConfirmButton>
        </div>
      </div>
    </li>
  );
}

function AgendaForm({
  item,
  defaultDate,
  subjects,
  onClose,
}: {
  item: AgendaEntry | null;
  defaultDate: string;
  subjects: SubjectChoice[];
  onClose: () => void;
}) {
  const router = useRouter();
  const [kind, setKind] = useState<AgendaKindValue>(item?.kind ?? "PROVA");
  const [title, setTitle] = useState(item?.title ?? "");
  const [date, setDate] = useState(item?.date ?? defaultDate);
  const [time, setTime] = useState(item?.time ?? "");
  const [subjectId, setSubjectId] = useState(item?.subject?.id ?? "");
  const [notes, setNotes] = useState(item?.notes ?? "");
  const [addingSubject, setAddingSubject] = useState(false);
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setPending(true);
    setError(null);

    try {
      await send(
        item ? `/api/agenda/${item.id}` : "/api/agenda",
        item ? "PATCH" : "POST",
        {
          kind,
          title,
          date,
          time: time || null,
          subjectId: subjectId || null,
          notes: notes.trim() || null,
        },
      );
      router.refresh();
      onClose();
    } catch (submitError) {
      setError(messageOf(submitError));
      setPending(false);
    }
  }

  return (
    <form
      onSubmit={submit}
      className="space-y-4 rounded-xl bg-ink-50 p-4 ring-1 ring-ink-200/70"
    >
      {error ? <Alert tone="error">{error}</Alert> : null}

      <div className="grid gap-4 sm:grid-cols-[1fr_9rem]">
        <div>
          <Label htmlFor="agenda-title">Nome</Label>
          <Input
            id="agenda-title"
            autoFocus
            required
            maxLength={MAX_AGENDA_TITLE}
            value={title}
            onChange={(event) => setTitle(event.target.value)}
            placeholder="Ex.: P1 de Cálculo 3"
          />
        </div>
        <div>
          <Label htmlFor="agenda-kind">Tipo</Label>
          <Select
            id="agenda-kind"
            value={kind}
            onChange={(event) => setKind(event.target.value as AgendaKindValue)}
          >
            {AGENDA_KINDS.map((value) => (
              <option key={value} value={value}>
                {agendaKindLabels[value]}
              </option>
            ))}
          </Select>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <Label htmlFor="agenda-date">Data</Label>
          <Input
            id="agenda-date"
            type="date"
            required
            min="2000-01-01"
            max="2099-12-31"
            value={date}
            onChange={(event) => setDate(event.target.value)}
          />
        </div>
        <div>
          <Label htmlFor="agenda-time">Horário (opcional)</Label>
          <Input
            id="agenda-time"
            type="time"
            value={time}
            onChange={(event) => setTime(event.target.value)}
          />
        </div>
      </div>

      <div>
        <Label htmlFor="agenda-subject">Matéria (opcional)</Label>
        <SubjectSelect
          id="agenda-subject"
          subjects={item?.subject ? [...subjects, item.subject] : subjects}
          value={subjectId}
          onChange={setSubjectId}
          onAddingChange={setAddingSubject}
          placeholder="Sem matéria"
        />
      </div>

      <div>
        <Label htmlFor="agenda-notes">Anotação (opcional)</Label>
        <Textarea
          id="agenda-notes"
          maxLength={MAX_AGENDA_NOTES}
          value={notes}
          onChange={(event) => setNotes(event.target.value)}
          placeholder="Conteúdo, sala, o que levar..."
        />
      </div>

      <div className="flex flex-wrap gap-2">
        <Button type="submit" size="sm" disabled={pending || addingSubject}>
          {pending ? "Salvando..." : item ? "Salvar" : "Adicionar"}
        </Button>
        <Button size="sm" variant="ghost" disabled={pending} onClick={onClose}>
          Cancelar
        </Button>
      </div>
    </form>
  );
}
