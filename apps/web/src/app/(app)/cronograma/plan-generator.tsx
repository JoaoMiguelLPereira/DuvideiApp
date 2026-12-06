"use client";

import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";

import { formatDuration, WEEKDAY_NAMES } from "@respondeaki/core";

import { Alert } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input, Label, Select } from "@/components/ui/form";
import { messageOf, sendJson } from "@/lib/send-json";
import { cn } from "@/lib/utils";

const DAYS = [1, 2, 3, 4, 5, 6, 0];

export function PlanGenerator({ hasBlocks }: { hasBlocks: boolean }) {
  const router = useRouter();
  const [weeklyHours, setWeeklyHours] = useState(10);
  const [weekdays, setWeekdays] = useState([1, 2, 3, 4, 5]);
  const [from, setFrom] = useState("14:00");
  const [to, setTo] = useState("22:00");
  const [blockMinutes, setBlockMinutes] = useState(60);
  const [replace, setReplace] = useState(true);
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<string | null>(null);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setPending(true);
    setError(null);
    setResult(null);
    try {
      const data = await sendJson<{ blocks: number; minutes: number; wanted: number }>(
        "/api/study-blocks/generate",
        "POST",
        { weeklyHours, weekdays, from, to, blockMinutes, replace: hasBlocks ? replace : true },
      );
      setResult(
        data.minutes < data.wanted
          ? `Criamos ${data.blocks} blocos (${formatDuration(data.minutes * 60)}). Não coube tudo nos horários livres: aumente a janela ou escolha mais dias.`
          : `Pronto! ${data.blocks} blocos, ${formatDuration(data.minutes * 60)} por semana. Ajuste o que quiser na grade abaixo.`,
      );
      router.refresh();
    } catch (requestError) {
      setError(messageOf(requestError));
    } finally {
      setPending(false);
    }
  }

  function toggle(day: number) {
    setWeekdays((current) => (current.includes(day) ? current.filter((item) => item !== day) : [...current, day]));
  }

  return (
    <form onSubmit={submit} className="space-y-4">
      {error ? <Alert tone="error">{error}</Alert> : null}
      {result ? <Alert tone="success">{result}</Alert> : null}

      <div className="grid gap-4 sm:grid-cols-3">
        <div>
          <Label htmlFor="plan-hours">Horas por semana</Label>
          <Input
            id="plan-hours"
            type="number"
            min={1}
            max={60}
            required
            value={weeklyHours}
            onChange={(event) => setWeeklyHours(Number(event.target.value))}
          />
        </div>
        <div>
          <Label htmlFor="plan-from">Livre a partir de</Label>
          <Input id="plan-from" type="time" required value={from} onChange={(event) => setFrom(event.target.value)} />
        </div>
        <div>
          <Label htmlFor="plan-to">Até</Label>
          <Input id="plan-to" type="time" required value={to} onChange={(event) => setTo(event.target.value)} />
        </div>
      </div>

      <fieldset>
        <legend className="mb-1.5 text-sm font-medium text-ink-700">Dias de estudo</legend>
        <div className="flex flex-wrap gap-2">
          {DAYS.map((day) => (
            <button
              key={day}
              type="button"
              aria-pressed={weekdays.includes(day)}
              onClick={() => toggle(day)}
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

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <Label htmlFor="plan-block">Duração de cada bloco</Label>
          <Select id="plan-block" value={blockMinutes} onChange={(event) => setBlockMinutes(Number(event.target.value))}>
            <option value={30}>30 min</option>
            <option value={45}>45 min</option>
            <option value={60}>1 hora</option>
            <option value={90}>1h30</option>
            <option value={120}>2 horas</option>
          </Select>
        </div>
        {hasBlocks ? (
          <label className="flex items-center gap-2 self-end pb-3 text-sm text-ink-700">
            <input
              type="checkbox"
              className="size-4 accent-[var(--series-1)]"
              checked={replace}
              onChange={(event) => setReplace(event.target.checked)}
            />
            Substituir o cronograma atual
          </label>
        ) : null}
      </div>

      <Button type="submit" size="sm" disabled={pending || weekdays.length === 0}>
        {pending ? "Gerando..." : "Gerar cronograma"}
      </Button>
    </form>
  );
}
