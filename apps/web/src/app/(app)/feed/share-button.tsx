"use client";

import { useCallback, useEffect, useRef, useState } from "react";

import { Alert } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input, Label } from "@/components/ui/form";
import { drawShareCard, type ShareData, type ShareStyle } from "@/lib/share-card";
import { cn } from "@/lib/utils";

/** O número fica só neste navegador, por publicação. */
function storageKey(postId: string): string {
  return `share-questions:${postId}`;
}

function readQuestions(postId: string): string {
  try {
    return localStorage.getItem(storageKey(postId)) ?? "";
  } catch {
    return ""; // localStorage indisponível
  }
}

type PostShareData = Omit<ShareData, "questions">;

const LABELS: Record<ShareStyle, string> = {
  photo: "Com a foto",
  color: "Colorido",
  sticker: "Etiqueta",
};

export function ShareButton({
  postId,
  data,
}: {
  postId: string;
  data: PostShareData;
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);

  return (
    <>
      <Button
        size="sm"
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
            postId={postId}
            data={data}
            onClose={() => dialogRef.current?.close()}
          />
        ) : null}
      </dialog>
    </>
  );
}

function ShareContent({
  postId,
  data,
  onClose,
}: {
  postId: string;
  data: PostShareData;
  onClose: () => void;
}) {
  const styles: ShareStyle[] = data.photoUrl
    ? ["photo", "color", "sticker"]
    : ["color", "sticker"];
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [style, setStyle] = useState<ShareStyle>(styles[0]);
  const [questions, setQuestions] = useState(() => readQuestions(postId));
  const [blob, setBlob] = useState<Blob | null>(null);
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  // a imagem fica pronta antes do clique: o iPhone só deixa compartilhar no
  // próprio toque, sem esperar
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    let cancelled = false;
    setBlob(null);
    setError(null);
    setMessage(null);

    drawShareCard(
      canvas,
      style,
      { ...data, questions: Number(questions) || 0 },
      () => cancelled,
    )
      .then(
        () =>
          new Promise<Blob | null>((resolve) =>
            canvas.toBlob(resolve, "image/png"),
          ),
      )
      .then((result) => {
        if (cancelled) return;
        if (!result) throw new Error("Não consegui criar a imagem.");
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
  }, [style, data, questions]);

  const file = blob
    ? new File([blob], "fokar-estudo.png", { type: "image/png" })
    : null;
  const canShare =
    file !== null &&
    typeof navigator.canShare === "function" &&
    navigator.canShare({ files: [file] });
  const canCopy =
    typeof ClipboardItem !== "undefined" && Boolean(navigator.clipboard?.write);

  function changeQuestions(value: string) {
    // só algarismos, sem zeros à esquerda, até 999
    const next = value.replace(/\D/g, "").replace(/^0+/, "").slice(0, 3);
    setQuestions(next);
    try {
      localStorage.setItem(storageKey(postId), next);
    } catch {
      // localStorage indisponível: vale só até fechar
    }
  }

  const download = useCallback(() => {
    if (!blob) return;
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "fokar-estudo.png";
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    setMessage("Imagem baixada. Abra o Instagram e escolha-a no story.");
  }, [blob]);

  async function share() {
    if (!file) return;
    try {
      await navigator.share({ files: [file] });
    } catch (shareError) {
      // fechar a janela de compartilhar não é erro
      if ((shareError as Error).name !== "AbortError") {
        setError("Não foi possível abrir o compartilhamento. Baixe a imagem.");
      }
    }
  }

  async function copy() {
    if (!blob) return;
    try {
      await navigator.clipboard.write([new ClipboardItem({ "image/png": blob })]);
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

      <div className="flex gap-2" role="group" aria-label="Modelo">
        {styles.map((option) => (
          <button
            key={option}
            type="button"
            aria-pressed={option === style}
            onClick={() => setStyle(option)}
            className={cn(
              "rounded-full px-3 py-1.5 text-xs font-medium transition-colors",
              option === style
                ? "bg-ink-900 text-surface"
                : "bg-ink-100 text-ink-600 hover:bg-ink-200",
            )}
          >
            {LABELS[option]}
          </button>
        ))}
      </div>

      <div className="flex items-center gap-3">
        <Label htmlFor={`questions-${postId}`} className="mb-0 shrink-0 whitespace-nowrap">
          Questões feitas
        </Label>
        <Input
          id={`questions-${postId}`}
          inputMode="numeric"
          placeholder="opcional"
          value={questions}
          onChange={(event) => changeQuestions(event.target.value)}
          className="min-w-0"
        />
      </div>

      <div className="flex h-72 items-center justify-center rounded-xl bg-[#646d82] p-3">
        <canvas
          ref={canvasRef}
          role="img"
          aria-label={`${data.duration} de ${data.subject}`}
          className="max-h-full max-w-full rounded-lg"
        />
      </div>

      {style === "sticker" ? (
        <p className="text-xs text-ink-500">
          Fundo transparente: cole por cima de uma foto sua no story.
        </p>
      ) : null}
      {error ? <Alert tone="error">{error}</Alert> : null}
      {message ? <Alert tone="success">{message}</Alert> : null}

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
          Baixar imagem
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
    </div>
  );
}
