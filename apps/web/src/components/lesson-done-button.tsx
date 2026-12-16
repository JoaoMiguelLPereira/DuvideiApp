"use client";

import { useState, useTransition } from "react";

import { setLessonDoneAction } from "@/app/actions/lesson-progress";
import { hapticLight, hapticSuccess } from "@/lib/haptics";
import { cn } from "@/lib/utils";

/** Botão do fim da aula: marca como feita e deixa desmarcar. */
export function LessonDoneButton({
  courseToken,
  lessonToken,
  initialDone,
}: {
  courseToken: string;
  lessonToken: string;
  initialDone: boolean;
}) {
  const [done, setDone] = useState(initialDone);
  const [error, setError] = useState<string | null>(null);
  const [pending, startTransition] = useTransition();

  function toggle() {
    const next = !done;
    if (next) hapticSuccess();
    else hapticLight();
    setDone(next); // muda na hora; volta se der erro
    setError(null);
    startTransition(async () => {
      const result = await setLessonDoneAction(courseToken, lessonToken, next);
      if ("error" in result) {
        setDone(!next);
        setError(result.error);
      }
    });
  }

  return (
    <div className="flex flex-col items-center gap-2 text-center">
      <button
        type="button"
        onClick={toggle}
        disabled={pending}
        aria-pressed={done}
        className={cn(
          "inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold transition-colors disabled:opacity-70 sm:w-auto",
          done
            ? "bg-emerald-50 text-emerald-800 ring-1 ring-inset ring-emerald-500"
            : "bg-brand-600 text-white hover:bg-brand-700",
        )}
      >
        <CheckIcon className="size-4" />
        {done ? "Aula feita" : "Marcar como feita"}
      </button>
      <p className="text-xs text-ink-400" aria-live="polite">
        {error ? (
          <span className="text-danger-700">{error}</span>
        ) : done ? (
          "Conta no seu progresso do curso. Clique de novo para desmarcar."
        ) : (
          "Terminou a teoria e os exercícios? Marque para acompanhar seu progresso."
        )}
      </p>
    </div>
  );
}

export function CheckIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="m5 12.5 4.5 4.5L19 7.5" />
    </svg>
  );
}
