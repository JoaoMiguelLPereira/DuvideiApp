"use client";

import { memo, useCallback, useEffect, useRef, useState } from "react";

import { ExamText } from "@/components/exam-text";
import { MathText } from "@/components/math-text";
import { Button } from "@/components/ui/button";
import {
  DUEL_QUESTIONS,
  formatDuelSeconds,
  OPTION_LETTERS,
  type DuelView,
} from "@/lib/duels";
import { cn } from "@/lib/utils";

/** Com a questão aberta, confere a cada tanto se o outro respondeu. */
const POLL_ACTIVE_MS = 2_000;
const POLL_PENDING_MS = 5_000;

function clock(ms: number): string {
  const total = Math.max(0, Math.ceil(ms / 1000));
  const minutes = Math.floor(total / 60);
  const seconds = total % 60;
  return `${minutes}:${String(seconds).padStart(2, "0")}`;
}

function SwordsIcon() {
  return (
    <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-brand-50 text-brand-700">
      <svg
        viewBox="0 0 24 24"
        className="size-5"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden
      >
        <path d="M14.5 17.5 3 6V3h3l11.5 11.5M13 19l6-6M16 16l4 4M19 21l2-2" />
        <path d="M14.5 6.5 18 3h3v3l-3.5 3.5M5 14l4 4M7 17l-3 3M3 19l2 2" />
      </svg>
    </span>
  );
}

/**
 * O duelo dentro da conversa: convite, questão com as alternativas, placar e
 * resultado. O cartão busca o estado sozinho enquanto o duelo está vivo.
 */
/**
 * Memorizado: digitar no chat redesenha a conversa, mas o cartão só muda
 * quando o duelo muda (ou o próprio cronômetro anda).
 */
export const DuelCard = memo(function DuelCard({
  duelId,
  fromMe,
  otherFirstName,
  time,
  onFinished,
}: {
  duelId: string;
  /** quem desafiou fui eu (lado do balão) */
  fromMe: boolean;
  otherFirstName: string;
  time: string;
  /** o duelo acabou agora, com a tela aberta: atualiza o placar da conversa */
  onFinished?: () => void;
}) {
  const [duel, setDuel] = useState<DuelView | null>(null);
  const [failed, setFailed] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [now, setNow] = useState(() => Date.now());
  /** diferença entre o relógio do servidor e o do aparelho */
  const offset = useRef(0);
  const lastStatus = useRef<DuelView["status"] | null>(null);
  const onFinishedRef = useRef(onFinished);
  onFinishedRef.current = onFinished;

  const accept = useCallback((next: DuelView) => {
    offset.current = new Date(next.serverNow).getTime() - Date.now();
    // terminou com a tela aberta (e não já terminado ao abrir a conversa)
    if (
      next.status === "FINISHED" &&
      lastStatus.current !== null &&
      lastStatus.current !== "FINISHED"
    ) {
      onFinishedRef.current?.();
    }
    lastStatus.current = next.status;
    setDuel(next);
    setFailed(false);
  }, []);

  const load = useCallback(async () => {
    try {
      const response = await fetch(`/api/duels/${encodeURIComponent(duelId)}`, {
        cache: "no-store",
      });
      if (!response.ok) throw new Error();
      const data = (await response.json()) as { duel: DuelView };
      accept(data.duel);
    } catch {
      setFailed(true);
    }
  }, [duelId, accept]);

  useEffect(() => {
    void load();
  }, [load]);

  const live = duel?.status === "ACTIVE" || duel?.status === "PENDING";

  // confere enquanto o duelo está vivo e a aba está à vista
  useEffect(() => {
    if (!live) return;
    const every = duel?.status === "ACTIVE" ? POLL_ACTIVE_MS : POLL_PENDING_MS;
    const timer = window.setInterval(() => {
      if (document.visibilityState === "visible") void load();
    }, every);
    const onVisible = () => {
      if (document.visibilityState === "visible") void load();
    };
    document.addEventListener("visibilitychange", onVisible);
    return () => {
      window.clearInterval(timer);
      document.removeEventListener("visibilitychange", onVisible);
    };
  }, [live, duel?.status, load]);

  // cronômetro da questão e do convite
  useEffect(() => {
    if (!live) return;
    const timer = window.setInterval(() => setNow(Date.now()), 250);
    return () => window.clearInterval(timer);
  }, [live]);

  async function act(body: Record<string, unknown>) {
    setBusy(true);
    setError(null);
    try {
      const response = await fetch(`/api/duels/${encodeURIComponent(duelId)}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      const data = (await response.json().catch(() => null)) as {
        duel?: DuelView;
        error?: string;
      } | null;
      if (!response.ok || !data?.duel) {
        setError(data?.error ?? "Não deu certo. Tente de novo.");
        void load();
        return;
      }
      accept(data.duel);
    } catch {
      setError("Sem conexão. Tente de novo.");
    } finally {
      setBusy(false);
    }
  }

  const serverNow = now + offset.current;
  const shell = cn(
    "w-[min(28rem,92%)] rounded-2xl border bg-surface p-3.5 text-sm shadow-xs",
    fromMe ? "rounded-br-md border-brand-500/40" : "rounded-bl-md border-ink-200",
  );

  if (!duel) {
    return (
      <div className={shell}>
        <div className="flex items-center gap-3">
          <SwordsIcon />
          <p className="text-ink-600">
            {failed ? (
              <>
                Não foi possível carregar o duelo.{" "}
                <button
                  type="button"
                  className="font-medium text-link-700 hover:underline"
                  onClick={() => void load()}
                >
                  Tentar de novo
                </button>
              </>
            ) : (
              "Carregando duelo..."
            )}
          </p>
        </div>
      </div>
    );
  }

  const header = (
    <div className="flex items-start gap-3">
      <SwordsIcon />
      <div className="min-w-0 flex-1">
        <p className="font-semibold text-ink-900">Duelo de questões</p>
        <p className="text-xs text-ink-500">
          {duel.courseTitle} · {DUEL_QUESTIONS} questões ·{" "}
          {formatDuelSeconds(duel.secondsPerQuestion)} cada · {time}
        </p>
      </div>
    </div>
  );

  const errorLine = error ? (
    <p role="alert" className="mt-2 text-xs text-danger-600">
      {error}
    </p>
  ) : null;

  // ---- convite --------------------------------------------------------------
  if (duel.status === "PENDING") {
    const left = new Date(duel.expiresAt).getTime() - serverNow;
    return (
      <div className={shell}>
        {header}
        <p className="mt-3 text-ink-700">
          {duel.challenger
            ? `Esperando ${otherFirstName} aceitar.`
            : `${otherFirstName} te desafiou! Quem errar sozinho na morte súbita perde.`}
        </p>
        <p className="mt-1 text-xs text-ink-500">
          O convite vale por mais <span className="tabular-nums">{clock(left)}</span>.
        </p>
        {duel.challenger ? (
          <div className="mt-3">
            <Button
              size="sm"
              variant="ghost"
              disabled={busy}
              onClick={() => void act({ action: "cancel" })}
            >
              Cancelar desafio
            </Button>
          </div>
        ) : (
          <div className="mt-3 flex gap-2">
            <Button size="sm" disabled={busy} onClick={() => void act({ action: "accept" })}>
              Aceitar duelo
            </Button>
            <Button
              size="sm"
              variant="secondary"
              disabled={busy}
              onClick={() => void act({ action: "decline" })}
            >
              Recusar
            </Button>
          </div>
        )}
        {errorLine}
      </div>
    );
  }

  if (duel.status === "DECLINED" || duel.status === "EXPIRED" || duel.status === "CANCELED") {
    const text =
      duel.status === "DECLINED"
        ? duel.challenger
          ? `${otherFirstName} recusou o duelo.`
          : "Você recusou o duelo."
        : duel.status === "EXPIRED"
          ? "O convite venceu sem resposta."
          : "O desafio foi cancelado.";
    return (
      <div className={cn(shell, "opacity-80")}>
        {header}
        <p className="mt-3 text-ink-500">{text}</p>
      </div>
    );
  }

  const score = (
    <div className="flex items-center justify-between rounded-xl bg-ink-50 px-3 py-2 ring-1 ring-inset ring-ink-100">
      <span className="text-xs font-medium text-ink-600">Você</span>
      <span className="text-lg font-semibold tabular-nums text-ink-900">
        {duel.myScore} <span className="text-ink-400">×</span> {duel.otherScore}
      </span>
      <span className="text-xs font-medium text-ink-600">{otherFirstName}</span>
    </div>
  );

  const last = duel.lastResult;
  const lastLine = last ? (
    <p className="mt-2 text-xs text-ink-500">
      Questão {last.number}: gabarito ({OPTION_LETTERS[last.correct]}) · você{" "}
      {last.myAnswer === last.correct ? "✅" : last.myAnswer === null ? "⏰" : "❌"} ·{" "}
      {otherFirstName}{" "}
      {last.otherAnswer === last.correct ? "✅" : last.otherAnswer === null ? "⏰" : "❌"}
    </p>
  ) : null;

  // ---- fim ------------------------------------------------------------------
  if (duel.status === "FINISHED") {
    const title =
      duel.outcome === "won"
        ? "Você venceu! 🏆"
        : duel.outcome === "lost"
          ? `${otherFirstName} venceu.`
          : "Empate.";
    return (
      <div className={shell}>
        {header}
        <p
          className={cn(
            "mt-3 text-base font-semibold",
            duel.outcome === "won" ? "text-emerald-700" : "text-ink-900",
          )}
        >
          {title}
        </p>
        <div className="mt-2">{score}</div>
        {lastLine}
      </div>
    );
  }

  // ---- questão aberta -------------------------------------------------------
  const round = duel.round;
  if (!round) {
    return (
      <div className={shell}>
        {header}
        <div className="mt-3">{score}</div>
        <p className="mt-2 text-xs text-ink-500">Abrindo a próxima questão...</p>
      </div>
    );
  }

  const left = new Date(round.deadline).getTime() - serverNow;
  const answered = round.myAnswer !== null;
  return (
    <div className={shell}>
      {header}
      <div className="mt-3">{score}</div>
      {lastLine}

      <div className="mt-3 flex items-center justify-between">
        <span className="text-xs font-semibold uppercase tracking-wide text-ink-500">
          {round.suddenDeath
            ? `Morte súbita · questão ${round.number}`
            : `Questão ${round.number} de ${DUEL_QUESTIONS}`}
        </span>
        <span
          className={cn(
            "rounded-full px-2 py-0.5 text-xs font-semibold tabular-nums",
            left <= 15_000 ? "bg-red-50 text-red-700" : "bg-ink-100 text-ink-700",
          )}
          aria-label="Tempo restante"
        >
          {clock(left)}
        </span>
      </div>

      <div className="mt-2 text-ink-900">
        <ExamText text={round.statement} />
      </div>

      <ol className="mt-3 space-y-1.5" aria-label="Alternativas">
        {round.options.map((option, position) => {
          const chosen = round.myAnswer === position;
          return (
            <li key={position}>
              <button
                type="button"
                disabled={busy || answered || left <= 0}
                onClick={() =>
                  void act({ action: "answer", round: round.number, option: position })
                }
                className={cn(
                  "flex w-full gap-2 rounded-lg px-3 py-2 text-left ring-1 ring-inset transition-colors disabled:cursor-default",
                  chosen
                    ? "bg-brand-50 ring-brand-500"
                    : "bg-ink-50 ring-ink-100 enabled:hover:bg-brand-50 enabled:hover:ring-brand-500/50",
                  answered && !chosen && "opacity-60",
                )}
              >
                <span className="font-semibold text-ink-500">({OPTION_LETTERS[position]})</span>
                <span className="min-w-0 overflow-x-auto overflow-y-hidden">
                  <MathText>{option}</MathText>
                </span>
              </button>
            </li>
          );
        })}
      </ol>

      <p className="mt-2 text-xs text-ink-500">
        {answered
          ? round.otherAnswered
            ? "Os dois responderam. Corrigindo..."
            : `Resposta enviada. Esperando ${otherFirstName}...`
          : round.otherAnswered
            ? `${otherFirstName} já respondeu. Sua vez!`
            : "Escolha uma alternativa. Não dá para trocar depois."}
      </p>
      {errorLine}
    </div>
  );
});
