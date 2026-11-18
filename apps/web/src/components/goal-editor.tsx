"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

import { formatDuration } from "@respondeaki/core";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/form";

export function GoalEditor({
  weeklyMinutes,
  weekSeconds,
}: {
  weeklyMinutes: number | null;
  weekSeconds: number;
}) {
  const router = useRouter();
  const [editing, setEditing] = useState(weeklyMinutes === null);
  const [value, setValue] = useState(weeklyMinutes?.toString() ?? "300");
  const [pending, setPending] = useState(false);

  async function save() {
    const minutes = Math.max(15, Number(value) || 0);
    setPending(true);

    try {
      const response = await fetch("/api/goals", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ weeklyMinutes: minutes }),
      });

      if (response.ok) {
        setEditing(false);
        router.refresh();
      }
    } finally {
      setPending(false);
    }
  }

  if (editing) {
    return (
      <div className="flex flex-wrap items-center gap-2">
        <Input
          type="number"
          min={15}
          step={15}
          value={value}
          onChange={(event) => setValue(event.target.value)}
          className="h-9 w-28"
          aria-label="Minutos por semana"
        />
        <span className="text-sm text-ink-500">min/semana</span>
        <Button size="sm" disabled={pending} onClick={save}>
          Salvar meta
        </Button>
        {weeklyMinutes !== null ? (
          <Button size="sm" variant="ghost" onClick={() => setEditing(false)}>
            Cancelar
          </Button>
        ) : null}
      </div>
    );
  }

  const targetSeconds = (weeklyMinutes ?? 0) * 60;
  const progress =
    targetSeconds > 0
      ? Math.min(100, Math.round((weekSeconds / targetSeconds) * 100))
      : 0;

  return (
    <div>
      <div className="flex items-center justify-between gap-2">
        <span className="text-sm font-medium text-ink-600">
          Meta desta semana
        </span>
        <button
          type="button"
          onClick={() => setEditing(true)}
          className="text-xs font-medium text-brand-700 hover:underline"
        >
          Editar
        </button>
      </div>

      <p className="mt-2 text-2xl font-semibold text-ink-900">
        {formatDuration(weekSeconds)}
        <span className="text-base font-normal text-ink-400">
          {" "}
          / {formatDuration(targetSeconds)}
        </span>
      </p>

      <div className="mt-3 h-2.5 w-full overflow-hidden rounded-full bg-ink-100">
        <div
          className="h-full rounded-full bg-brand-600 transition-all"
          style={{ width: `${progress}%` }}
        />
      </div>
      <p className="mt-1.5 text-xs text-ink-400">
        {progress >= 100
          ? "Meta batida 🎉"
          : `${progress}% da meta de ${weeklyMinutes ?? 0} minutos`}
      </p>
    </div>
  );
}
