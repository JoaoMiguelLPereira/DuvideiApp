"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";

import { PremiumLock } from "@/components/premium-lock";
import { Alert } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input, Label } from "@/components/ui/form";
import { hapticLight, hapticSelection, isNativeCapacitor } from "@/lib/haptics";
import { shareFile } from "@/lib/native-share";
import {
  drawShareCard,
  type ShareData,
  type ShareStyle,
} from "@/lib/share-card";
import {
  drawPreviewMark,
  drawSticker,
  playReplay,
  PREMIUM_STICKERS,
  recordReplay,
  STICKER_LABELS,
  type StickerStyle,
} from "@/lib/share-stickers";
import { cn } from "@/lib/utils";
import type { StickerStats } from "@/server/share-stickers";

/** De onde vêm os números: uma publicação do feed ou uma sessão do painel. */
export type ShareSource = { kind: "post" | "session"; id: string };

function statsUrl(source: ShareSource): string {
  return source.kind === "post"
    ? `/api/feed/${source.id}/share`
    : `/api/study-sessions/${source.id}/share`;
}

/** O número fica só neste navegador, por publicação ou sessão. */
function storageKey(source: ShareSource): string {
  return source.kind === "post"
    ? `share-questions:${source.id}`
    : `share-questions:session:${source.id}`;
}

function readQuestions(source: ShareSource): string {
  try {
    return localStorage.getItem(storageKey(source)) ?? "";
  } catch {
    return ""; // localStorage indisponível
  }
}

type PostShareData = Omit<ShareData, "questions"> & { durationSeconds: number };

type Choice = ShareStyle | StickerStyle;

const LABELS: Record<Choice, string> = {
  photo: "Com a foto",
  color: "Colorido",
  sticker: "Clássica",
  ...STICKER_LABELS,
};

const STICKERS: StickerStyle[] = [
  "splits",
  "numbers",
  "start",
  "receipt",
  "chips",
  "week",
  "countdown",
  "replay",
];

function isSticker(choice: Choice): choice is StickerStyle {
  return choice in STICKER_LABELS;
}

function isLocked(choice: Choice, stats: StickerStats | null): boolean {
  return (
    isSticker(choice) && PREMIUM_STICKERS.includes(choice) && !stats?.premium
  );
}

/** Nome e tipo do arquivo conforme o que foi gerado (imagem ou vídeo). */
function fileOf(blob: Blob): File {
  const extension = blob.type.includes("mp4")
    ? "mp4"
    : blob.type.includes("webm")
      ? "webm"
      : "png";
  return new File([blob], `fokar-estudo.${extension}`, {
    type: blob.type || "image/png",
  });
}

export function ShareButton({
  source,
  data,
  size = "sm",
}: {
  source: ShareSource;
  data: PostShareData;
  size?: "xs" | "sm";
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);

  return (
    <>
      <Button
        size={size}
        variant="secondary"
        onClick={() => {
          setOpen(true);
          dialogRef.current?.showModal();
        }}
      >
        Compartilhar
      </Button>

      <dialog
        ref={dialogRef}
        aria-label="Compartilhar tempo de estudo"
        onClose={() => setOpen(false)}
        // clique fora da caixa fecha
        onClick={(event) => {
          if (event.target === event.currentTarget) event.currentTarget.close();
        }}
        className="m-auto w-[calc(100%-2rem)] max-w-sm rounded-2xl bg-surface p-0 shadow-xl text-ink-900 backdrop:bg-black/60"
      >
        {open ? (
          <ShareContent
            source={source}
            data={data}
            onClose={() => dialogRef.current?.close()}
          />
        ) : null}
      </dialog>
    </>
  );
}

function ShareContent({
  source,
  data,
  onClose,
}: {
  source: ShareSource;
  data: PostShareData;
  onClose: () => void;
}) {
  const styles: ShareStyle[] = data.photoUrl ? ["photo", "color"] : ["color"];
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [style, setStyle] = useState<Choice>(styles[0]);
  const [stats, setStats] = useState<StickerStats | null>(null);
  const [statsError, setStatsError] = useState<string | null>(null);
  const url = statsUrl(source);

  // números das etiquetas (semana, matérias do dia, prova...): uma vez por abertura
  useEffect(() => {
    let cancelled = false;
    fetch(url)
      .then(async (response) => {
        const body = await response.json().catch(() => null);
        if (!response.ok)
          throw new Error(body?.error ?? "Não consegui carregar seus números.");
        return body as StickerStats;
      })
      .then((result) => {
        if (!cancelled) setStats(result);
      })
      .catch((fetchError: unknown) => {
        if (!cancelled) {
          setStatsError(
            fetchError instanceof Error
              ? fetchError.message
              : "Erro inesperado.",
          );
        }
      });
    return () => {
      cancelled = true;
    };
  }, [url]);

  const locked = isLocked(style, stats);
  const waitingStats = isSticker(style) && !stats;
  const missingExam = style === "countdown" && stats !== null && !stats.nextExam;
  const [questions, setQuestions] = useState(() => readQuestions(source));
  const [blob, setBlob] = useState<Blob | null>(null);
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [nativeApp, setNativeApp] = useState(false);

  useEffect(() => {
    setNativeApp(isNativeCapacitor());
  }, []);

  // a imagem fica pronta antes do clique: o iPhone só deixa compartilhar no
  // próprio toque, sem esperar
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    let cancelled = false;
    canvas.getContext("2d")?.clearRect(0, 0, canvas.width, canvas.height);
    setBlob(null);
    setError(null);
    setMessage(null);
    if (isSticker(style) && !stats) return;
    if (missingExam) return;

    const shared = { ...data, questions: Number(questions) || 0 };

    // etiqueta do premium para quem é grátis: só a prévia, sem arquivo
    if (locked && stats && isSticker(style)) {
      if (style === "replay") {
        playReplay(
          canvas,
          { ...shared, stats },
          () => cancelled,
          () => drawPreviewMark(canvas),
        );
      } else {
        drawSticker(canvas, style, { ...shared, stats })
          .then(() => {
            if (!cancelled) drawPreviewMark(canvas);
          })
          .catch((drawError: unknown) => {
            if (!cancelled) {
              setError(
                drawError instanceof Error
                  ? drawError.message
                  : "Erro inesperado.",
              );
            }
          });
      }
      return () => {
        cancelled = true;
      };
    }
    const toPng = () =>
      new Promise<Blob | null>((resolve) =>
        canvas.toBlob(resolve, "image/png"),
      );

    let job: Promise<Blob | null>;
    if (style === "replay" && stats) {
      job = recordReplay(canvas, { ...shared, stats }, () => cancelled);
    } else if (isSticker(style) && stats) {
      job = drawSticker(canvas, style as Exclude<StickerStyle, "replay">, {
        ...shared,
        stats,
      }).then(toPng);
    } else {
      job = drawShareCard(
        canvas,
        style as ShareStyle,
        shared,
        () => cancelled,
      ).then(toPng);
    }

    job
      .then((result) => {
        if (cancelled) return;
        if (!result || result.size === 0)
          throw new Error("Não consegui criar a imagem.");
        setBlob(result);
      })
      .catch((drawError: unknown) => {
        if (cancelled) return;
        setError(
          drawError instanceof Error ? drawError.message : "Erro inesperado.",
        );
      });

    return () => {
      cancelled = true;
    };
  }, [style, data, questions, stats, locked, missingExam]);

  const file = blob ? fileOf(blob) : null;
  const isVideo = file !== null && !file.type.startsWith("image/");
  const canShare =
    file !== null &&
    (nativeApp ||
      (typeof navigator.canShare === "function" &&
        navigator.canShare({ files: [file] })));
  const canCopy =
    !isVideo &&
    typeof ClipboardItem !== "undefined" &&
    Boolean(navigator.clipboard?.write);

  function changeQuestions(value: string) {
    // só algarismos, sem zeros à esquerda, até 999
    const next = value.replace(/\D/g, "").replace(/^0+/, "").slice(0, 3);
    setQuestions(next);
    try {
      localStorage.setItem(storageKey(source), next);
    } catch {
      // localStorage indisponível: vale só até fechar
    }
  }

  const download = useCallback(() => {
    if (!blob) return;
    const named = fileOf(blob);
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = named.name;
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    setMessage(
      named.type.startsWith("image/")
        ? "Imagem baixada. Abra o Instagram e escolha-a no story."
        : "Vídeo baixado. Abra o Instagram e escolha-o no story.",
    );
  }, [blob]);

  async function share() {
    if (!file) return;
    setError(null);
    try {
      await shareFile(file, { title: "Fokar" });
    } catch {
      setError("Não foi possível abrir o compartilhamento. Baixe a imagem.");
    }
  }

  async function copy() {
    if (!blob) return;
    try {
      await navigator.clipboard.write([
        new ClipboardItem({ "image/png": blob }),
      ]);
      hapticLight();
      setMessage("Imagem copiada. No story, toque na tela e escolha Colar.");
    } catch {
      setError("Não foi possível copiar. Baixe a imagem.");
    }
  }

  return (
    <div className="space-y-4 p-5">
      <div className="flex items-center justify-between gap-3">
        <h2 className="text-base font-semibold text-ink-900">Compartilhar</h2>
        <Button size="sm" variant="ghost" onClick={onClose}>
          Fechar
        </Button>
      </div>

      <div className="space-y-2">
        <ChoiceRow
          label="Story"
          options={styles}
          active={style}
          stats={stats}
          onPick={setStyle}
        />
        <ChoiceRow
          label="Etiquetas"
          options={["sticker", ...STICKERS]}
          active={style}
          stats={stats}
          onPick={setStyle}
        />
      </div>

      <div className="flex items-center gap-3">
        <Label htmlFor={`questions-${source.kind}-${source.id}`} className="mb-0 shrink-0 whitespace-nowrap">
          Questões feitas
        </Label>
        <Input
          id={`questions-${source.kind}-${source.id}`}
          inputMode="numeric"
          placeholder="opcional"
          value={questions}
          onChange={(event) => changeQuestions(event.target.value)}
          className="min-w-0"
        />
      </div>

      <div className="relative flex h-72 items-center justify-center rounded-xl bg-[#646d82] p-3">
        <canvas
          ref={canvasRef}
          role="img"
          aria-label={`${data.duration} de ${data.subject}`}
          className={cn(
            "max-h-full max-w-full rounded-lg",
            (missingExam || Boolean(error)) && "hidden",
          )}
          // sem "salvar imagem como" na prévia do premium
          onContextMenu={locked ? (event) => event.preventDefault() : undefined}
        />
        {missingExam ? (
          <div className="flex max-w-xs flex-col items-center gap-2 text-center text-white">
            <p className="text-sm font-semibold">Nenhuma prova futura na agenda</p>
            <p className="text-xs text-white/80">
              Marque um compromisso do tipo Prova com data de hoje em diante na
              agenda do painel para usar esta etiqueta.
            </p>
            <Link
              href="/painel"
              onClick={onClose}
              className="mt-1 inline-flex items-center rounded-lg bg-white/15 px-3 py-1.5 text-xs font-medium text-white transition-colors hover:bg-white/25"
            >
              Abrir agenda no painel
            </Link>
          </div>
        ) : null}
        {waitingStats && !statsError ? (
          <p className="absolute text-sm text-white">
            Carregando seus números…
          </p>
        ) : null}
        {style === "replay" && !locked && !blob && !error && stats ? (
          <p className="absolute bottom-2 rounded-full bg-black/50 px-3 py-1 text-xs text-white">
            Gravando o vídeo…
          </p>
        ) : null}
      </div>

      {locked ? (
        <PremiumLock title={`A etiqueta ${LABELS[style]} é do premium`}>
          Essa é a prévia com os seus números. Assine para baixar e compartilhar
          a semana em barras, a contagem para a prova e o replay do dia.
        </PremiumLock>
      ) : null}

      {!locked &&
      !missingExam &&
      (style === "sticker" || (isSticker(style) && style !== "replay")) ? (
        <p className="text-xs text-ink-500">
          Fundo transparente: cole por cima de uma foto sua no story.
        </p>
      ) : null}
      {isSticker(style) && statsError ? (
        <Alert tone="error">{statsError}</Alert>
      ) : null}
      {error ? <Alert tone="error">{error}</Alert> : null}
      {message ? <Alert tone="success">{message}</Alert> : null}

      {locked ? null : (
        <div className="flex flex-wrap gap-2">
          {canShare ? (
            <Button size="sm" disabled={!blob} onClick={() => void share()}>
              Compartilhar
            </Button>
          ) : null}
          <Button
            size="sm"
            variant={canShare ? "secondary" : "primary"}
            disabled={!blob}
            onClick={download}
          >
            {isVideo ? "Baixar vídeo" : "Baixar imagem"}
          </Button>
          {canCopy ? (
            <Button
              size="sm"
              variant="secondary"
              disabled={!blob}
              onClick={() => void copy()}
            >
              Copiar
            </Button>
          ) : null}
        </div>
      )}
    </div>
  );
}

function ChoiceRow({
  label,
  options,
  active,
  stats,
  onPick,
}: {
  label: string;
  options: Choice[];
  active: Choice;
  stats: StickerStats | null;
  onPick: (choice: Choice) => void;
}) {
  return (
    <div role="group" aria-label={label}>
      <p className="mb-1.5 text-xs font-medium text-ink-500">{label}</p>
      <div className="flex flex-wrap gap-2">
        {options.map((option) => {
          const premiumOnly =
            isSticker(option) && PREMIUM_STICKERS.includes(option);
          return (
            <button
              key={option}
              type="button"
              aria-pressed={option === active}
              onClick={() => {
                hapticSelection();
                onPick(option);
              }}
              className={cn(
                "inline-flex items-center gap-1 rounded-full px-3 py-1.5 text-xs font-medium transition-colors",
                option === active
                  ? "bg-ink-900 text-surface"
                  : "bg-ink-100 text-ink-600 hover:bg-ink-200",
              )}
            >
              {LABELS[option]}
              {premiumOnly ? (
                <span
                  aria-label={
                    isLocked(option, stats)
                      ? "do premium, bloqueada"
                      : "do premium"
                  }
                >
                  {isLocked(option, stats) ? "🔒" : "✨"}
                </span>
              ) : null}
            </button>
          );
        })}
      </div>
    </div>
  );
}
