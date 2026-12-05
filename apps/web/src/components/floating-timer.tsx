"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type PointerEvent as ReactPointerEvent,
  type ReactNode,
} from "react";

import { formatClock } from "@respondeaki/core";

import { useStudyGoal } from "@/components/study-goal";
import { useTauntGuard } from "@/components/study-taunts";
import {
  PHASE_LABEL,
  phaseDurationMs,
  useStudySession,
  type ActiveSession,
} from "@/components/use-study-session";
import { Button } from "@/components/ui/button";
import { ConfirmButton } from "@/components/ui/confirm-button";
import { onTimerChange } from "@/lib/timer-channel";
import { cn } from "@/lib/utils";

const STORAGE_KEY = "cronometro-flutuante";
const SIZES = ["mini", "medio", "grande"] as const;
/** Distância mínima das bordas da janela. */
const GAP = 16;
/** Altura da barra de abas que fica embaixo no celular (com folga). */
const BOTTOM_BAR = 68;
/** Menos que isto é clique, não arraste. */
const DRAG_THRESHOLD = 4;

type Size = (typeof SIZES)[number];
/** Distância do canto inferior direito: continua no lugar se a janela mudar. */
type Position = { right: number; bottom: number };
type Saved = { size: Size; position: Position };

const DEFAULT: Saved = {
  size: "medio",
  position: { right: GAP, bottom: GAP },
};

function loadSaved(): Saved {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "") as Saved;
    if (
      SIZES.includes(saved.size) &&
      Number.isFinite(saved.position?.right) &&
      Number.isFinite(saved.position?.bottom)
    ) {
      return saved;
    }
  } catch {
    // nada salvo, ou localStorage indisponível
  }
  return DEFAULT;
}

/** Cresce e encolhe preso ao canto da tela mais próximo. */
function keepCorner(before: DOMRect, panel: HTMLElement | null): Position {
  const { clientWidth, clientHeight } = document.documentElement;
  const width = panel?.offsetWidth ?? 0;
  const height = panel?.offsetHeight ?? 0;
  const onLeft = before.left + before.width / 2 < clientWidth / 2;
  const onTop = before.top + before.height / 2 < clientHeight / 2;
  return {
    right: clientWidth - (onLeft ? before.left + width : before.right),
    bottom: clientHeight - (onTop ? before.top + height : before.bottom),
  };
}

/**
 * Cronômetro que acompanha a pessoa pelo site. Some onde já existe um
 * cronômetro na página: dois ao mesmo tempo avançariam o Pomodoro em dobro.
 */
export function FloatingTimer({
  active,
  subjectName,
}: {
  active: ActiveSession | null;
  subjectName: string | null;
}) {
  const pathname = usePathname();
  const router = useRouter();

  // começou, pausou ou terminou em outra aba do navegador
  useEffect(() => onTimerChange(() => router.refresh()), [router]);

  if (
    !active ||
    pathname === "/painel" ||
    pathname === "/cronometro" ||
    pathname === "/cronometro/foco"
  ) {
    return null;
  }
  return (
    <FloatingPanel key={active.id} active={active} subjectName={subjectName} />
  );
}

function FloatingPanel({
  active,
  subjectName,
}: {
  active: ActiveSession;
  subjectName: string | null;
}) {
  const timer = useStudySession(active);
  const panel = useRef<HTMLElement>(null);
  // só aparece depois de ler o que está salvo, para não pular de lugar
  const [saved, setSaved] = useState<Saved | null>(null);
  const goal = useStudyGoal(Boolean(timer.session), saved !== null);
  const { guard, dialog } = useTauntGuard();
  const drag = useRef<{ x: number; y: number; from: Position } | null>(null);
  const [dragging, setDragging] = useState(false);
  const beforeResize = useRef<DOMRect | null>(null);

  const clamp = useCallback((position: Position): Position => {
    const width = panel.current?.offsetWidth ?? 0;
    const height = panel.current?.offsetHeight ?? 0;
    // sem a barra de rolagem, como o `right` do CSS
    const { clientWidth, clientHeight } = document.documentElement;
    const maxRight = Math.max(GAP, clientWidth - width - GAP);
    // no celular, não cobre a barra de abas
    const minBottom =
      GAP + (window.matchMedia("(max-width: 767px)").matches ? BOTTOM_BAR : 0);
    const maxBottom = Math.max(minBottom, clientHeight - height - GAP);
    return {
      right: Math.min(maxRight, Math.max(GAP, position.right)),
      bottom: Math.min(maxBottom, Math.max(minBottom, position.bottom)),
    };
  }, []);

  useEffect(() => setSaved(loadSaved()), []);

  const size = saved?.size;
  useEffect(() => {
    if (!saved || dragging) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(saved));
    } catch {
      // sem armazenamento, vale só nesta página
    }
  }, [saved, dragging]);

  // ao mudar de tamanho, ou se a janela encolher, continua inteiro na tela
  useLayoutEffect(() => {
    if (!size) return;
    const fit = () => {
      const before = beforeResize.current;
      beforeResize.current = null;
      setSaved((current) => {
        if (!current) return current;
        const position = clamp(
          before ? keepCorner(before, panel.current) : current.position,
        );
        return position.right === current.position.right &&
          position.bottom === current.position.bottom
          ? current
          : { ...current, position };
      });
    };
    fit();
    window.addEventListener("resize", fit);
    return () => window.removeEventListener("resize", fit);
  }, [size, clamp]);

  // finalizado: some na hora, sem esperar a página atualizar
  if (!saved || !timer.session) return dialog;

  function resize(step: 1 | -1) {
    beforeResize.current = panel.current?.getBoundingClientRect() ?? null;
    setSaved((current) => {
      if (!current) return current;
      const next = SIZES[SIZES.indexOf(current.size) + step];
      return next ? { ...current, size: next } : current;
    });
  }

  function startDrag(event: ReactPointerEvent<HTMLElement>) {
    if (event.button !== 0 || !saved) return;
    if ((event.target as Element).closest("button, a")) return;
    event.currentTarget.setPointerCapture(event.pointerId);
    drag.current = { x: event.clientX, y: event.clientY, from: saved.position };
  }

  function moveDrag(event: ReactPointerEvent<HTMLElement>) {
    const start = drag.current;
    if (!start) return;
    const dx = event.clientX - start.x;
    const dy = event.clientY - start.y;
    if (!dragging && Math.hypot(dx, dy) < DRAG_THRESHOLD) return;
    setDragging(true);
    const position = clamp({
      right: start.from.right - dx,
      bottom: start.from.bottom - dy,
    });
    setSaved((current) => (current ? { ...current, position } : current));
  }

  function endDrag() {
    drag.current = null;
    setDragging(false);
  }

  const resting = timer.isPomodoro && timer.phase !== "focus";
  const paused = timer.session?.status === "PAUSED";
  const status = timer.isPomodoro
    ? PHASE_LABEL[timer.phase]
    : paused
      ? "Pausado"
      : "Em andamento";
  const goalLeft = goal > 0 ? goal * 60 - timer.seconds : 0;
  const time =
    !timer.isPomodoro && goal > 0
      ? goalLeft > 0
        ? formatClock(goalLeft)
        : `+${formatClock(-goalLeft)}`
      : formatClock(timer.isPomodoro ? timer.remainingSeconds : timer.seconds);
  const mini = size === "mini";
  const large = size === "grande";

  const dot = (
    <span
      aria-hidden
      className={cn(
        "size-2 shrink-0 rounded-full",
        paused || resting ? "bg-amber-400" : "animate-pulse bg-emerald-400",
      )}
    />
  );
  const controls = (
    <div className="flex shrink-0">
      {mini ? null : (
        <IconButton label="Diminuir o cronômetro" onClick={() => resize(-1)}>
          <path d="M5 12h14" />
        </IconButton>
      )}
      {large ? null : (
        <IconButton label="Aumentar o cronômetro" onClick={() => resize(1)}>
          <path d="M5 12h14M12 5v14" />
        </IconButton>
      )}
    </div>
  );

  return (
    <>
    <section
      ref={panel}
      aria-label="Cronômetro em andamento"
      style={saved.position}
      onPointerDown={startDrag}
      onPointerMove={moveDrag}
      onPointerUp={endDrag}
      onPointerCancel={endDrag}
      className={cn(
        "fixed z-40 max-w-[calc(100vw-2rem)] touch-none select-none fokar-timer-panel text-white shadow-xl ring-1 ring-white/15",
        dragging ? "cursor-grabbing" : "cursor-grab",
        mini && "flex items-center gap-2.5 rounded-full py-1.5 pl-4 pr-1.5",
        size === "medio" && "w-64 rounded-2xl p-4",
        large && "w-[calc(100vw-2rem)] rounded-2xl p-4 sm:w-96 sm:p-6",
      )}
    >
      {mini ? (
        <>
          {dot}
          <span className="sr-only">{status}</span>
          <time className="font-mono text-base font-semibold tabular-nums">
            {time}
          </time>
          {controls}
        </>
      ) : (
        <>
          <div className="flex items-center justify-between gap-2">
            <p className="flex min-w-0 items-center gap-2 text-xs font-medium text-white/70">
              {dot}
              <span className="truncate">{status}</span>
            </p>
            {controls}
          </div>

          <time
            className={cn(
              "mt-1 block font-mono font-semibold tabular-nums tracking-tight",
              large ? "text-5xl sm:text-6xl" : "text-4xl",
            )}
          >
            {time}
          </time>
          <p className="mt-1 truncate text-sm text-white/60">
            {subjectName ?? "Estudo livre"}
          </p>

          {large && timer.isPomodoro ? (
            <div className="mt-4 h-1.5 overflow-hidden rounded-full bg-white/10">
              <div
                className={cn(
                  "h-full rounded-full",
                  resting ? "bg-amber-400" : "bg-emerald-400",
                )}
                style={{
                  width: `${Math.max(
                    0,
                    100 -
                      (timer.remainingSeconds * 100_000) /
                        phaseDurationMs(timer.phase),
                  )}%`,
                }}
              />
            </div>
          ) : null}

          {timer.error ? (
            <p role="alert" className="mt-2 text-xs text-red-300">
              {timer.error}
            </p>
          ) : null}

          <div className="mt-4 flex flex-wrap items-center gap-2">
            <Button
              size="sm"
              variant="secondary"
              disabled={timer.pending}
              onClick={() =>
                void (timer.isPomodoro
                  ? timer.advance()
                  : paused
                    ? timer.resume()
                    : guard("pause", timer.seconds, goal, () => void timer.pause()))
              }
            >
              {timer.isPomodoro ? "Pular fase" : paused ? "Retomar" : "Pausar"}
            </Button>
            <ConfirmButton
              size="sm"
              variant="danger"
              disabled={timer.pending}
              confirmLabel="Finalizar mesmo?"
              onConfirm={() =>
                guard("finish", timer.seconds, timer.isPomodoro ? 0 : goal, () =>
                  void timer.finish(),
                )
              }
            >
              Finalizar
            </ConfirmButton>
            {large ? (
              <Link
                href="/cronometro"
                className="ml-auto text-sm font-medium text-white/70 hover:text-white hover:underline"
              >
                Tela cheia
              </Link>
            ) : null}
          </div>
        </>
      )}
    </section>
    {dialog}
    </>
  );
}

function IconButton({
  label,
  onClick,
  children,
}: {
  label: string;
  onClick: () => void;
  children: ReactNode;
}) {
  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      onClick={onClick}
      className="grid size-10 cursor-pointer place-items-center rounded-full text-white/70 transition-colors hover:bg-white/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-400 sm:size-8"
    >
      <svg
        viewBox="0 0 24 24"
        className="size-4"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        aria-hidden
      >
        {children}
      </svg>
    </button>
  );
}
