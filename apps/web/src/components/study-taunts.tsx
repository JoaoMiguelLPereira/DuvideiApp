"use client";

import { useCallback, useEffect, useState } from "react";

import { Button } from "@/components/ui/button";
import { formatGoal } from "@/components/study-goal";

type TauntAction = "pause" | "finish";

type Taunt = { title: string; message: string };

const pick = <T,>(list: readonly T[]): T =>
  list[Math.floor(Math.random() * list.length)]!;

const TOO_EARLY: readonly Taunt[] = [
  { title: "Já cansou?", message: "Tu deve ser herdeiro, né? Porque estudando assim..." },
  { title: "Sério isso?", message: "Nem esquentou a cadeira e já quer levantar." },
  { title: "Calma, campeão", message: "O café nem esfriou ainda." },
  { title: "Opa, opa", message: "Isso foi um estudo ou um aquecimento?" },
  { title: "Eita", message: "Com esse ritmo, a prova vai te estudar." },
];

const BEFORE_GOAL: readonly ((left: string, goal: string) => Taunt)[] = [
  (left, goal) => ({
    title: "Tá quase!",
    message: `Faltam só ${left} pra bater sua meta de ${goal}. Vai largar agora?`,
  }),
  (left) => ({
    title: "Desistindo na reta final?",
    message: `Mais ${left} e você vira lenda. Ou pelo menos passa na prova.`,
  }),
  (left, goal) => ({
    title: "E a meta?",
    message: `Foi você que escolheu ${goal}. Faltam ${left}. Só lembrando.`,
  }),
];

const NO_GOAL_SHORT: readonly Taunt[] = [
  { title: "Já?", message: "Nem deu tempo de esquecer o que leu. Bora mais um pouco?" },
  { title: "Pausa de novo?", message: "O cérebro só aquece depois dos 20 minutos, viu." },
  { title: "Vai mesmo?", message: "Tua versão do futuro na prova pediu pra você ficar." },
];

function minutesLabel(seconds: number): string {
  const minutes = Math.max(1, Math.ceil(seconds / 60));
  return minutes === 1 ? "1 minuto" : `${minutes} minutos`;
}

/** Zoeira certa para o momento, ou `null` quando já estudou o bastante. */
export function tauntFor(elapsedSeconds: number, goalMinutes: number): Taunt | null {
  if (elapsedSeconds < 5 * 60) return pick(TOO_EARLY);
  if (goalMinutes > 0) {
    const left = goalMinutes * 60 - elapsedSeconds;
    if (left > 0) return pick(BEFORE_GOAL)(minutesLabel(left), formatGoal(goalMinutes));
    return null;
  }
  if (elapsedSeconds < 20 * 60) return pick(NO_GOAL_SHORT);
  return null;
}

const CONFIRM_LABEL: Record<TauntAction, string> = {
  pause: "Pausar mesmo assim",
  finish: "Finalizar mesmo assim",
};

/**
 * Antes de pausar ou finalizar cedo demais, mostra uma provocação e pergunta
 * se é isso mesmo. Depois da meta (ou de estudar bastante), age direto.
 */
export function useTauntGuard() {
  const [open, setOpen] = useState<{
    taunt: Taunt;
    action: TauntAction;
    run: () => void;
  } | null>(null);

  const guard = useCallback(
    (action: TauntAction, elapsedSeconds: number, goalMinutes: number, run: () => void) => {
      const taunt = tauntFor(elapsedSeconds, goalMinutes);
      if (taunt) setOpen({ taunt, action, run });
      else run();
    },
    [],
  );

  const dialog = open ? (
    <TauntDialog
      taunt={open.taunt}
      confirmLabel={CONFIRM_LABEL[open.action]}
      onStay={() => setOpen(null)}
      onConfirm={() => {
        open.run();
        setOpen(null);
      }}
    />
  ) : null;

  return { guard, dialog };
}

function TauntDialog({
  taunt,
  confirmLabel,
  onStay,
  onConfirm,
}: {
  taunt: Taunt;
  confirmLabel: string;
  onStay: () => void;
  onConfirm: () => void;
}) {
  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") onStay();
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onStay]);

  return (
    <div
      className="fixed inset-0 z-[60] flex items-end justify-center bg-black/60 p-4 backdrop-blur-sm sm:items-center"
      onClick={onStay}
    >
      <div
        role="alertdialog"
        aria-modal="true"
        aria-labelledby="taunt-title"
        aria-describedby="taunt-message"
        className="w-full max-w-sm rounded-3xl bg-surface p-6 text-ink-900 shadow-xl ring-1 ring-ink-200"
        onClick={(event) => event.stopPropagation()}
      >
        <p id="taunt-title" className="text-lg font-semibold tracking-tight">
          {taunt.title}
        </p>
        <p id="taunt-message" className="mt-2 text-sm text-ink-600">
          {taunt.message}
        </p>
        <div className="mt-6 flex flex-col gap-2">
          <Button autoFocus className="w-full" onClick={onStay}>
            Voltar a estudar
          </Button>
          <Button variant="ghost" className="w-full" onClick={onConfirm}>
            {confirmLabel}
          </Button>
        </div>
      </div>
    </div>
  );
}
