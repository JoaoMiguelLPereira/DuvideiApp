"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState, type FormEvent } from "react";

import { gridHours, MAX_BLOCK_TOPIC, minutesOf, WEEKDAY_NAMES } from "@respondeaki/core";

import { Alert } from "@/components/ui/badge";
import { Button, buttonClass } from "@/components/ui/button";
import { ConfirmButton } from "@/components/ui/confirm-button";
import { Input, Label, Select } from "@/components/ui/form";
import { messageOf, sendJson } from "@/lib/send-json";
import { cn } from "@/lib/utils";
import type { ClassSlotEntry } from "@/server/class-slots";
import type { EnrolledSubject } from "@/server/enrollments";
import type { StudyBlockEntry } from "@/server/study-blocks";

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
const FREE_COLOR = "var(--series-other)";
const HOUR_HEIGHT = 44;
const WEEK = [1, 2, 3, 4, 5, 6, 0];

type Draft = { block: StudyBlockEntry | null; weekday: number; startTime: string };

function hourLabel(hour: number): string {
  return `${String(hour).padStart(2, "0")}:00`;
}

function blockTitle(block: StudyBlockEntry): string {
  return block.subjectName ?? "Estudo livre";
}

export function Planner({
  blocks,
  classes,
  subjects,
}: {
  blocks: StudyBlockEntry[];
  classes: ClassSlotEntry[];
  subjects: EnrolledSubject[];
}) {
  const router = useRouter();
  const [draft, setDraft] = useState<Draft | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [showFullGrid, setShowFullGrid] = useState(false);
  const today = new Date().getDay();
  const [mobileDay, setMobileDay] = useState(today);

  // cores por matéria: as matérias do período primeiro, depois as que sobraram
  const subjectIds = [
    ...subjects.map((subject) => subject.id),
    ...blocks.map((block) => block.subjectId).filter((id): id is string => id !== null),
  ];
  const colors = new Map([...new Set(subjectIds)].map((id, index) => [id, COLORS[index % COLORS.length]!]));
  const colorOf = (block: StudyBlockEntry) => (block.subjectId ? colors.get(block.subjectId) : FREE_COLOR);

  const { from, to } = gridHours([...blocks, ...classes]);
  const hours = Array.from({ length: to - from }, (_, index) => from + index);
  const top = (time: string) => ((minutesOf(time) - from * 60) / 60) * HOUR_HEIGHT;
  const byStart = <T extends { startTime: string }>(a: T, b: T) => minutesOf(a.startTime) - minutesOf(b.startTime);

  const todayBlocks = blocks.filter((block) => block.weekday === today).sort(byStart);

  async function clearAll() {
    setBusy(true);
    setError(null);
    try {
      await sendJson("/api/study-blocks", "DELETE");
      setDraft(null);
      router.refresh();
    } catch (requestError) {
      setError(messageOf(requestError));
    } finally {
      setBusy(false);
    }
  }

  const dayItems = (day: number) =>
    [
      ...blocks.filter((block) => block.weekday === day).map((block) => ({ kind: "block" as const, block, startTime: block.startTime })),
      ...classes.filter((slot) => slot.weekday === day).map((slot) => ({ kind: "class" as const, slot, startTime: slot.startTime })),
    ].sort(byStart);

  return (
    <div className="space-y-5">
      {error ? <Alert tone="error">{error}</Alert> : null}

      <section aria-label="Hoje" className="rounded-xl bg-ink-50 p-4 ring-1 ring-ink-200/70">
        <h3 className="text-sm font-semibold text-ink-900">Hoje ({WEEKDAY_NAMES[today]})</h3>
        {todayBlocks.length === 0 ? (
          <p className="mt-1 text-sm text-ink-500">Nenhum bloco de estudo planejado para hoje.</p>
        ) : (
          <ul className="mt-2 space-y-2">
            {todayBlocks.map((block) => (
              <li key={block.id} className="flex items-center gap-3">
                <span aria-hidden className="h-8 w-1.5 shrink-0 rounded-full" style={{ backgroundColor: colorOf(block) }} />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium text-ink-900">
                    {blockTitle(block)}
                    {block.topic ? <span className="font-normal text-ink-500"> · {block.topic}</span> : null}
                  </p>
                  <p className="text-xs tabular-nums text-ink-500">
                    {block.startTime}–{block.endTime}
                  </p>
                </div>
                <Link href="/cronometro" className={buttonClass("secondary", "xs")}>
                  Estudar agora
                </Link>
              </li>
            ))}
          </ul>
        )}
      </section>

      {draft ? (
        <BlockForm
          key={draft.block?.id ?? `${draft.weekday}-${draft.startTime}`}
          draft={draft}
          subjects={subjects}
          onClose={() => setDraft(null)}
        />
      ) : (
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-2">
            <Button size="sm" onClick={() => setDraft({ block: null, weekday: mobileDay, startTime: "19:00" })}>
              + Adicionar bloco
            </Button>
            {blocks.length > 0 ? (
              <ConfirmButton
                size="sm"
                variant="ghost"
                disabled={busy}
                confirmLabel="Apagar todos os blocos?"
                onConfirm={() => void clearAll()}
              >
                Apagar cronograma
              </ConfirmButton>
            ) : null}
          </div>
          <Button size="xs" variant="ghost" className="md:hidden" onClick={() => setShowFullGrid((current) => !current)}>
            {showFullGrid ? "Ver por dia" : "Grade completa"}
          </Button>
        </div>
      )}

      {!showFullGrid ? (
        <div className="space-y-3 md:hidden">
          <div role="tablist" aria-label="Dia da semana" className="-mx-1 flex gap-1.5 overflow-x-auto px-1 pb-1 [scrollbar-width:none]">
            {WEEK.map((day) => {
              const selected = day === mobileDay;
              const count = blocks.filter((block) => block.weekday === day).length;
              return (
                <button
                  key={day}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setMobileDay(day)}
                  className={cn(
                    "flex min-h-10 shrink-0 items-center gap-1.5 rounded-xl px-3.5 text-sm font-medium transition-colors",
                    selected ? "bg-ink-900 text-surface" : "bg-ink-50 text-ink-600 ring-1 ring-ink-200/80 hover:bg-ink-100",
                  )}
                >
                  <span>{WEEKDAY_NAMES[day]}</span>
                  {count > 0 ? <span className={cn("text-xs tabular-nums", selected ? "text-surface/75" : "text-ink-400")}>{count}</span> : null}
                </button>
              );
            })}
          </div>

          {dayItems(mobileDay).length === 0 ? (
            <p className="rounded-xl bg-ink-50 p-4 text-center text-sm text-ink-500 ring-1 ring-ink-200/70">
              Nada em {WEEKDAY_NAMES[mobileDay]}.
            </p>
          ) : (
            <ul className="space-y-2">
              {dayItems(mobileDay).map((item) =>
                item.kind === "class" ? (
                  <li key={`c-${item.slot.id}`} className="flex items-center gap-3 rounded-xl bg-ink-100/60 p-3 text-ink-500">
                    <span aria-hidden className="h-10 w-1.5 shrink-0 rounded-full bg-ink-300" />
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-medium">Aula: {item.slot.subjectName}</p>
                      <p className="text-xs tabular-nums">
                        {item.slot.startTime}–{item.slot.endTime}
                      </p>
                    </div>
                  </li>
                ) : (
                  <li key={item.block.id}>
                    <button
                      type="button"
                      onClick={() => setDraft({ block: item.block, weekday: item.block.weekday, startTime: item.block.startTime })}
                      className={cn(
                        "flex w-full items-center gap-3 rounded-xl bg-ink-50 p-3 text-left ring-1 ring-ink-200/70",
                        draft?.block?.id === item.block.id && "ring-2 ring-brand-500",
                      )}
                    >
                      <span aria-hidden className="h-10 w-1.5 shrink-0 rounded-full" style={{ backgroundColor: colorOf(item.block) }} />
                      <span className="min-w-0 flex-1">
                        <span className="block truncate text-sm font-semibold text-ink-900">{blockTitle(item.block)}</span>
                        <span className="block truncate text-xs tabular-nums text-ink-500">
                          {item.block.startTime}–{item.block.endTime}
                          {item.block.topic ? ` · ${item.block.topic}` : ""}
                        </span>
                      </span>
                    </button>
                  </li>
                ),
              )}
            </ul>
          )}
        </div>
      ) : null}

      <div className={cn("overflow-x-auto", showFullGrid ? "block" : "hidden md:block")}>
        <div className="min-w-[44rem]">
          <div className="grid" style={{ gridTemplateColumns: `3rem repeat(${WEEK.length}, 1fr)` }}>
            <span />
            {WEEK.map((day) => (
              <p key={day} className={cn("pb-2 text-center text-xs font-medium", day === today ? "text-ink-900" : "text-ink-600")}>
                {WEEKDAY_NAMES[day]}
                {day === today ? " · hoje" : ""}
              </p>
            ))}

            <div>
              {hours.map((hour) => (
                <p key={hour} className="pr-2 text-right text-[0.7rem] leading-none text-ink-400" style={{ height: HOUR_HEIGHT }}>
                  {hourLabel(hour)}
                </p>
              ))}
            </div>

            {WEEK.map((day) => (
              <div key={day} className="relative border-l border-ink-100" style={{ height: hours.length * HOUR_HEIGHT }}>
                {hours.map((hour) => (
                  <button
                    key={hour}
                    type="button"
                    aria-label={`Adicionar bloco ${WEEKDAY_NAMES[day]} às ${hourLabel(hour)}`}
                    onClick={() => setDraft({ block: null, weekday: day, startTime: hourLabel(hour) })}
                    className="block w-full border-t border-ink-100 transition-colors hover:bg-brand-50"
                    style={{ height: HOUR_HEIGHT }}
                  />
                ))}

                {classes
                  .filter((slot) => slot.weekday === day)
                  .map((slot) => (
                    <div
                      key={`c-${slot.id}`}
                      title={`Aula de ${slot.subjectName}, ${slot.startTime} às ${slot.endTime}`}
                      className="pointer-events-none absolute inset-x-0.5 overflow-hidden rounded-md bg-ink-100 px-1.5 py-1 text-ink-500 [background-image:repeating-linear-gradient(135deg,transparent_0_6px,rgba(0,0,0,0.04)_6px_12px)]"
                      style={{ top: top(slot.startTime) + 1, height: Math.max(20, top(slot.endTime) - top(slot.startTime) - 2) }}
                    >
                      <span className="block truncate text-[0.7rem] font-medium leading-tight">Aula</span>
                      <span className="block truncate text-[0.7rem] leading-tight">{slot.subjectName}</span>
                    </div>
                  ))}

                {blocks
                  .filter((block) => block.weekday === day)
                  .map((block) => (
                    <button
                      key={block.id}
                      type="button"
                      onClick={() => setDraft({ block, weekday: block.weekday, startTime: block.startTime })}
                      title={`${blockTitle(block)}${block.topic ? ` (${block.topic})` : ""}, ${block.startTime} às ${block.endTime}`}
                      className={cn(
                        "absolute inset-x-0.5 flex flex-col overflow-hidden rounded-md border-l-4 bg-surface py-1 pl-1.5 pr-1 text-left shadow-sm ring-1 ring-ink-200/70 transition-colors hover:bg-ink-50",
                        draft?.block?.id === block.id && "ring-2 ring-brand-500",
                      )}
                      style={{
                        top: top(block.startTime) + 1,
                        height: Math.max(20, top(block.endTime) - top(block.startTime) - 2),
                        borderLeftColor: colorOf(block),
                      }}
                    >
                      <span className="block truncate text-xs font-semibold leading-tight text-ink-900">{blockTitle(block)}</span>
                      <span className="block truncate text-[0.7rem] leading-tight text-ink-500">
                        {block.topic ?? `${block.startTime}–${block.endTime}`}
                      </span>
                    </button>
                  ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function BlockForm({
  draft,
  subjects,
  onClose,
}: {
  draft: Draft;
  subjects: EnrolledSubject[];
  onClose: () => void;
}) {
  const router = useRouter();
  const { block } = draft;
  const [subjectId, setSubjectId] = useState(block ? (block.subjectId ?? "") : (subjects[0]?.id ?? ""));
  const [weekdays, setWeekdays] = useState([draft.weekday]);
  const [startTime, setStartTime] = useState(draft.startTime);
  const [endTime, setEndTime] = useState(
    block?.endTime ?? hourLabel(Math.min(23, Math.floor(minutesOf(draft.startTime) / 60) + 1)),
  );
  const [topic, setTopic] = useState(block?.topic ?? "");
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const formRef = useRef<HTMLFormElement>(null);

  // a matéria do bloco pode não estar mais no período: mantém na lista
  const options =
    block?.subjectId && !subjects.some((subject) => subject.id === block.subjectId)
      ? [...subjects, { id: block.subjectId, name: block.subjectName ?? "Matéria" }]
      : subjects;

  useEffect(() => {
    formRef.current?.scrollIntoView({ block: "nearest" });
  }, []);

  async function run(url: string, method: string, body?: unknown) {
    setPending(true);
    setError(null);
    try {
      await sendJson(url, method, body);
      router.refresh();
      onClose();
    } catch (requestError) {
      setError(messageOf(requestError));
      setPending(false);
    }
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const common = { subjectId: subjectId || null, startTime, endTime, topic: topic.trim() || null };
    void (block
      ? run(`/api/study-blocks/${block.id}`, "PATCH", { ...common, weekday: weekdays[0] })
      : run("/api/study-blocks", "POST", { ...common, weekdays }));
  }

  function toggleDay(day: number) {
    if (block) {
      setWeekdays([day]);
      return;
    }
    setWeekdays((current) => (current.includes(day) ? current.filter((item) => item !== day) : [...current, day]));
  }

  return (
    <form ref={formRef} onSubmit={submit} className="scroll-mt-20 space-y-4 rounded-xl bg-ink-50 p-4 ring-1 ring-ink-200/70">
      <h3 className="text-sm font-semibold text-ink-900">
        {block ? `Editar bloco de ${WEEKDAY_NAMES[block.weekday]} às ${block.startTime}` : "Novo bloco de estudo"}
      </h3>
      {error ? <Alert tone="error">{error}</Alert> : null}

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <Label htmlFor="block-subject">Matéria</Label>
          <Select id="block-subject" value={subjectId} onChange={(event) => setSubjectId(event.target.value)}>
            {options.map((subject) => (
              <option key={subject.id} value={subject.id}>
                {subject.name}
              </option>
            ))}
            <option value="">Estudo livre (sem matéria)</option>
          </Select>
        </div>
        <div>
          <Label htmlFor="block-topic">O que estudar (opcional)</Label>
          <Input
            id="block-topic"
            maxLength={MAX_BLOCK_TOPIC}
            value={topic}
            onChange={(event) => setTopic(event.target.value)}
            placeholder="Ex.: lista 3, revisar integrais"
          />
        </div>
      </div>

      <fieldset>
        <legend className="mb-1.5 text-sm font-medium text-ink-700">{block ? "Dia" : "Dias (repete toda semana)"}</legend>
        <div className="flex flex-wrap gap-2">
          {WEEK.map((day) => (
            <button
              key={day}
              type="button"
              aria-pressed={weekdays.includes(day)}
              onClick={() => toggleDay(day)}
              className={cn(
                "min-h-9 rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors",
                weekdays.includes(day) ? "bg-ink-900 text-surface" : "bg-surface text-ink-600 ring-1 ring-ink-200 hover:bg-ink-100",
              )}
            >
              {WEEKDAY_NAMES[day]}
            </button>
          ))}
        </div>
      </fieldset>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <Label htmlFor="block-start">Começa</Label>
          <Input id="block-start" type="time" required value={startTime} onChange={(event) => setStartTime(event.target.value)} />
        </div>
        <div>
          <Label htmlFor="block-end">Termina</Label>
          <Input id="block-end" type="time" required value={endTime} onChange={(event) => setEndTime(event.target.value)} />
        </div>
      </div>

      <div className="flex flex-wrap gap-2">
        <Button type="submit" size="sm" disabled={pending || weekdays.length === 0}>
          {pending ? "Salvando..." : block ? "Salvar" : "Adicionar"}
        </Button>
        <Button size="sm" variant="ghost" disabled={pending} onClick={onClose}>
          Cancelar
        </Button>
        {block ? (
          <ConfirmButton
            size="sm"
            variant="secondary"
            disabled={pending}
            confirmLabel="Apagar mesmo?"
            onConfirm={() => void run(`/api/study-blocks/${block.id}`, "DELETE")}
          >
            Apagar este bloco
          </ConfirmButton>
        ) : null}
      </div>
    </form>
  );
}
