"use client";

import { useState, type ReactNode } from "react";

export type CheckpointOption = {
  label: ReactNode;
  correct?: boolean;
  feedback: ReactNode;
};

/** Micro-checagem interativa no meio da aula para fixar o conceito na hora. */
export function LessonCheckpoint({
  question,
  options,
}: {
  question: ReactNode;
  options: CheckpointOption[];
}) {
  const [selected, setSelected] = useState<number | null>(null);
  const picked = selected !== null ? options[selected] : null;

  return (
    <div className="rounded-xl bg-ink-50 px-4 py-3.5 ring-1 ring-inset ring-ink-200">
      <p className="text-xs font-semibold uppercase tracking-wide text-link-700">
        Teste rápido
      </p>
      <div className="mt-1 overflow-x-auto overflow-y-hidden py-0.5 text-sm font-medium leading-relaxed text-ink-900">
        {question}
      </div>

      <div className="mt-3 flex flex-wrap gap-2">
        {options.map((option, index) => {
          const isSelected = selected === index;
          const tone = !isSelected
            ? "bg-surface text-ink-800 ring-ink-200 hover:ring-brand-400"
            : option.correct
              ? "bg-emerald-50 text-emerald-900 ring-emerald-400"
              : "bg-red-50 text-red-900 ring-red-400";

          return (
            <button
              key={index}
              type="button"
              onClick={() => setSelected(index)}
              aria-pressed={isSelected}
              className={`cursor-pointer rounded-lg px-3 py-1.5 text-left text-sm leading-snug ring-1 ring-inset transition ${tone}`}
            >
              {option.label}
            </button>
          );
        })}
      </div>

      {picked ? (
        <div
          className={`mt-3 overflow-x-auto overflow-y-hidden rounded-lg px-3.5 py-2.5 text-sm leading-relaxed ${
            picked.correct
              ? "bg-emerald-50 text-emerald-900 ring-1 ring-inset ring-emerald-200"
              : "bg-amber-50 text-ink-800 ring-1 ring-inset ring-amber-200"
          }`}
        >
          <span className="font-semibold">
            {picked.correct ? "Isso mesmo! " : "Quase lá — "}
          </span>
          {picked.feedback}
        </div>
      ) : null}
    </div>
  );
}
