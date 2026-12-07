"use client";

import { useCallback, useEffect, useState, type ReactNode } from "react";

import { Badge, type BadgeVariant } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";

export type SimuladoItem = {
  label: string;
  level: string;
  levelIndex: number;
  statement: ReactNode;
  solution: ReactNode;
};

/** Como a pessoa se corrigiu em cada questão. */
type Grade = "right" | "half" | "wrong";

const GRADE_POINTS: Record<Grade, number> = { right: 1, half: 0.5, wrong: 0 };

const levelVariant: BadgeVariant[] = ["neutral", "brand", "warning", "danger"];

type Saved = {
  /** começou e ainda não entregou */
  startedAt?: number;
  /** entregou: as notas de cada questão (null = ainda não corrigiu) */
  grades?: (Grade | null)[];
  finishedAt?: number;
  timeUp?: boolean;
  best?: number;
};

function read(key: string): Saved {
  try {
    return JSON.parse(localStorage.getItem(key) ?? "{}") as Saved;
  } catch {
    return {};
  }
}

function write(key: string, value: Saved) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // sem localStorage o simulado funciona, só não guarda
  }
}

function clock(seconds: number): string {
  const safe = Math.max(0, seconds);
  const hours = Math.floor(safe / 3600);
  const minutes = Math.floor((safe % 3600) / 60);
  const rest = safe % 60;
  const mm = String(minutes).padStart(2, "0");
  const ss = String(rest).padStart(2, "0");
  return hours > 0 ? `${hours}:${mm}:${ss}` : `${mm}:${ss}`;
}

function scoreOf(grades: (Grade | null)[]): number {
  const points = grades.reduce((sum, grade) => sum + (grade ? GRADE_POINTS[grade] : 0), 0);
  return Math.round((points / grades.length) * 100) / 10;
}

/**
 * Simulado com tempo: a pessoa resolve no papel, entrega, vê a resolução de
 * cada questão e marca se acertou. A nota sai de 0 a 10. O andamento fica no
 * navegador, então recarregar a página não zera o relógio.
 */
export function SimuladoRunner({
  storageKey,
  minutes,
  items,
}: {
  storageKey: string;
  minutes: number;
  items: SimuladoItem[];
}) {
  const [saved, setSaved] = useState<Saved | null>(null);
  const [now, setNow] = useState(() => Date.now());

  useEffect(() => setSaved(read(storageKey)), [storageKey]);

  const update = useCallback(
    (next: Saved) => {
      write(storageKey, next);
      setSaved(next);
    },
    [storageKey],
  );

  const running = saved?.startedAt != null && saved.grades == null;
  const remaining = running
    ? Math.round((saved.startedAt! + minutes * 60_000 - now) / 1000)
    : minutes * 60;

  const finish = useCallback(
    (timeUp: boolean) => {
      const current = read(storageKey);
      update({
        best: current.best,
        startedAt: current.startedAt,
        finishedAt: Date.now(),
        timeUp,
        grades: items.map(() => null),
      });
      window.scrollTo({ top: 0, behavior: "smooth" });
    },
    [items, storageKey, update],
  );

  useEffect(() => {
    if (!running) return;
    const id = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(id);
  }, [running]);

  useEffect(() => {
    if (running && remaining <= 0) finish(true);
  }, [running, remaining, finish]);

  if (saved === null) return null;

  // ------------------------------------------------------------ antes de começar
  if (!running && saved.grades == null) {
    return (
      <Card>
        <CardContent className="space-y-4">
          <ul className="list-disc space-y-1 pl-5 text-sm text-ink-600">
            <li>
              {items.length} questões, do aquecimento ao desafio. Tempo sugerido:{" "}
              <strong className="text-ink-900">{minutes} minutos</strong>.
            </li>
            <li>Resolva no papel, sem consultar a aula. O relógio continua mesmo se você sair da página.</li>
            <li>
              Ao entregar, aparece a resolução de cada questão. Marque se acertou e a nota sai de 0 a 10.
            </li>
          </ul>
          {saved.best != null ? (
            <p className="text-sm text-ink-500">
              Sua melhor nota aqui: <strong className="text-ink-900">{saved.best.toFixed(1).replace(".", ",")}</strong>
            </p>
          ) : null}
          <Button onClick={() => update({ best: saved.best, startedAt: Date.now() })}>
            Começar o simulado
          </Button>
        </CardContent>
      </Card>
    );
  }

  const reviewing = saved.grades != null;
  const grades = saved.grades ?? [];
  const graded = grades.filter((grade) => grade !== null).length;
  const allGraded = reviewing && graded === items.length;
  const score = allGraded ? scoreOf(grades) : null;

  function grade(index: number, value: Grade) {
    // parte do que está guardado agora, não da renderização: cliques seguidos não se perdem
    const current = read(storageKey);
    const next = [...(current.grades ?? items.map(() => null))];
    next[index] = next[index] === value ? null : value;
    const done = next.every((item) => item !== null);
    const nextScore = done ? scoreOf(next) : null;
    update({
      ...current,
      grades: next,
      best: nextScore != null ? Math.max(current.best ?? 0, nextScore) : current.best,
    });
  }

  return (
    <div className="space-y-4">
      {/* barra fixa com o relógio enquanto resolve; com a nota depois */}
      <div className="sticky top-16 z-10 flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-surface/95 px-4 py-3 shadow-sm ring-1 ring-ink-200/80 backdrop-blur">
        {reviewing ? (
          <p className="text-sm text-ink-600">
            {saved.timeUp ? "Tempo esgotado. " : ""}
            {allGraded ? (
              <>
                Nota:{" "}
                <strong
                  className={cn(
                    "text-lg tabular-nums",
                    score! >= 7 ? "text-emerald-600" : score! >= 5 ? "text-amber-700" : "text-danger-600",
                  )}
                >
                  {score!.toFixed(1).replace(".", ",")}
                </strong>
              </>
            ) : (
              <>
                Corrigido: {graded} de {items.length}. Marque cada questão.
              </>
            )}
          </p>
        ) : (
          <p className="text-sm text-ink-600">
            Tempo restante:{" "}
            <strong
              className={cn("text-lg tabular-nums", remaining < 300 ? "text-danger-600" : "text-ink-900")}
              aria-live={remaining < 60 ? "polite" : "off"}
            >
              {clock(remaining)}
            </strong>
          </p>
        )}
        {reviewing ? (
          <Button size="sm" variant="secondary" onClick={() => update({ best: saved.best })}>
            Refazer
          </Button>
        ) : (
          <Button size="sm" onClick={() => finish(false)}>
            Entregar
          </Button>
        )}
      </div>

      {items.map((item, index) => (
        <Card key={index}>
          <CardContent>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-sm font-semibold text-ink-900">Questão {index + 1}</h2>
              <div className="flex items-center gap-2">
                <span className="text-xs text-ink-400">{item.label}</span>
                <Badge variant={levelVariant[item.levelIndex] ?? "neutral"}>{item.level}</Badge>
              </div>
            </div>
            <div className="mt-3 overflow-x-auto overflow-y-hidden py-1 text-base leading-relaxed text-ink-800">
              {item.statement}
            </div>

            {reviewing ? (
              <>
                {item.solution}
                <div
                  className="mt-4 flex flex-wrap items-center gap-2"
                  role="group"
                  aria-label={`Correção da questão ${index + 1}`}
                >
                  <span className="text-xs text-ink-500">Você acertou?</span>
                  {(
                    [
                      ["right", "Acertei", "bg-emerald-600 ring-emerald-600"],
                      ["half", "Em parte", "bg-amber-500 ring-amber-500"],
                      ["wrong", "Errei", "bg-red-600 ring-red-600"],
                    ] as const
                  ).map(([value, label, active]) => (
                    <button
                      key={value}
                      type="button"
                      aria-pressed={grades[index] === value}
                      onClick={() => grade(index, value)}
                      className={cn(
                        "rounded-full px-3 py-1 text-xs font-medium ring-1 ring-inset transition-colors",
                        grades[index] === value ? cn("text-white", active) : "text-ink-600 ring-ink-200 hover:bg-ink-100",
                      )}
                    >
                      {label}
                    </button>
                  ))}
                </div>
              </>
            ) : null}
          </CardContent>
        </Card>
      ))}

      {!reviewing ? (
        <div className="flex justify-end">
          <Button onClick={() => finish(false)}>Entregar o simulado</Button>
        </div>
      ) : null}
    </div>
  );
}
