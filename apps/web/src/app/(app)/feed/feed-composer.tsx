"use client";

import { useRouter } from "next/navigation";
import {
  useEffect,
  useRef,
  useState,
  type ChangeEvent,
  type FormEvent,
} from "react";

import {
  FEED_PHOTO_MAX_SIDE,
  FEED_POST_KIND_LABEL,
  FEED_POST_KINDS,
  fitWithin,
  MAX_FEED_PHOTO_BYTES,
  MAX_FEED_TEXT,
  type FeedPostKind,
} from "@respondeaki/core";

import { Alert } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Label, Select, Textarea } from "@/components/ui/form";
import { cn } from "@/lib/utils";

const PLACEHOLDER: Record<FeedPostKind, string> = {
  STUDY: "O que você estudou hoje?",
  PROJECT: "Conte sobre o projeto: o que é, em que pé está, se precisa de gente...",
  RESEARCH: "Sobre o que é a pesquisa? Achou algo legal?",
  EXTENSION: "Qual o projeto de extensão e o que vocês estão fazendo?",
  QUESTION: "Qual a sua dúvida? Quanto mais contexto, melhor.",
};

export type ShareableSession = { id: string; label: string };

type Photo = { blob: Blob; url: string; width: number; height: number };

/**
 * Reduz a foto e converte para JPEG. Redesenhar no canvas também descarta os
 * metadados do arquivo, inclusive a localização GPS das fotos de celular.
 */
async function preparePhoto(file: File): Promise<Omit<Photo, "url">> {
  const bitmap = await createImageBitmap(file).catch(() => null);
  if (!bitmap) {
    throw new Error("Não consegui ler essa imagem. Use JPG, PNG ou WebP.");
  }

  const size = fitWithin(bitmap.width, bitmap.height, FEED_PHOTO_MAX_SIDE);
  const canvas = document.createElement("canvas");
  canvas.width = size.width;
  canvas.height = size.height;

  const context = canvas.getContext("2d");
  if (!context) throw new Error("Seu navegador não conseguiu abrir a imagem.");

  context.fillStyle = "#ffffff";
  context.fillRect(0, 0, size.width, size.height);
  context.imageSmoothingQuality = "high";
  context.drawImage(bitmap, 0, 0, size.width, size.height);
  bitmap.close();

  for (const quality of [0.82, 0.65, 0.45, 0.3]) {
    const blob = await new Promise<Blob | null>((resolve) =>
      canvas.toBlob(resolve, "image/jpeg", quality),
    );
    if (blob && blob.size <= MAX_FEED_PHOTO_BYTES) return { blob, ...size };
  }

  throw new Error("Essa foto é pesada demais. Tente outra.");
}

export function FeedComposer({
  sessions,
  initialSessionId,
}: {
  sessions: ShareableSession[];
  initialSessionId: string;
}) {
  const router = useRouter();
  const inputRef = useRef<HTMLInputElement>(null);
  const [kind, setKind] = useState<FeedPostKind>("STUDY");
  const [sessionId, setSessionId] = useState(initialSessionId);
  // tempo de estudo só faz sentido em post de estudo
  const shownSessionId = kind === "STUDY" ? sessionId : "";
  const [text, setText] = useState("");
  const [photo, setPhoto] = useState<Photo | null>(null);
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const photoUrl = photo?.url;
  useEffect(() => {
    if (!photoUrl) return;
    return () => URL.revokeObjectURL(photoUrl);
  }, [photoUrl]);

  async function handleFile(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    event.target.value = ""; // permite escolher o mesmo arquivo de novo
    if (!file) return;

    setError(null);
    setPending(true);
    try {
      const prepared = await preparePhoto(file);
      setPhoto({ ...prepared, url: URL.createObjectURL(prepared.blob) });
    } catch (photoError) {
      setError(
        photoError instanceof Error ? photoError.message : "Erro inesperado.",
      );
    } finally {
      setPending(false);
    }
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setPending(true);
    setError(null);

    try {
      const form = new FormData();
      form.set("kind", kind);
      if (shownSessionId) form.set("sessionId", shownSessionId);
      if (text.trim()) form.set("text", text.trim());
      if (photo) {
        form.set("photo", photo.blob, "foto.jpg");
        form.set("photoWidth", String(photo.width));
        form.set("photoHeight", String(photo.height));
      }

      const response = await fetch("/api/feed", { method: "POST", body: form });
      if (!response.ok) {
        const data = (await response.json().catch(() => null)) as {
          error?: string;
        } | null;
        throw new Error(data?.error ?? "Não foi possível publicar.");
      }

      setSessionId("");
      setKind("STUDY");
      setText("");
      setPhoto(null);
      router.replace("/feed");
      router.refresh();
    } catch (submitError) {
      setError(
        submitError instanceof Error ? submitError.message : "Erro inesperado.",
      );
    } finally {
      setPending(false);
    }
  }

  return (
    <form onSubmit={submit} className="space-y-4">
      {error ? <Alert tone="error">{error}</Alert> : null}

      <fieldset>
        <legend className="mb-1.5 text-sm font-medium text-ink-700">
          Sobre o quê?
        </legend>
        <div className="flex flex-wrap gap-2">
          {FEED_POST_KINDS.map((option) => (
            <label
              key={option}
              className={cn(
                "cursor-pointer rounded-full px-3 py-1.5 text-sm font-medium ring-1 ring-inset transition-colors has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-brand-500",
                kind === option
                  ? "bg-brand-50 text-link-700 ring-brand-200"
                  : "text-ink-600 ring-ink-200 hover:bg-ink-100",
              )}
            >
              <input
                type="radio"
                name="kind"
                value={option}
                checked={kind === option}
                onChange={() => setKind(option)}
                className="sr-only"
              />
              {FEED_POST_KIND_LABEL[option]}
            </label>
          ))}
        </div>
      </fieldset>

      {kind === "STUDY" ? (
      <div>
        <Label htmlFor="feed-session">Tempo de estudo</Label>
        <Select
          id="feed-session"
          value={sessionId}
          onChange={(event) => setSessionId(event.target.value)}
        >
          <option value="">
            {sessions.length > 0
              ? "Sem tempo de estudo (só texto ou foto)"
              : "Nenhuma sessão concluída para publicar"}
          </option>
          {sessions.map((session) => (
            <option key={session.id} value={session.id}>
              {session.label}
            </option>
          ))}
        </Select>
      </div>
      ) : null}

      <div>
        <Label htmlFor="feed-text">
          {kind === "STUDY" ? "Legenda (opcional)" : "Texto"}
        </Label>
        <Textarea
          id="feed-text"
          value={text}
          maxLength={MAX_FEED_TEXT}
          onChange={(event) => setText(event.target.value)}
          placeholder={PLACEHOLDER[kind]}
        />
      </div>

      {photo ? (
        <div className="relative">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={photo.url}
            alt="Prévia da foto"
            className="max-h-80 w-full rounded-xl bg-ink-100 object-contain"
          />
          <Button
            size="sm"
            variant="secondary"
            className="absolute right-2 top-2"
            disabled={pending}
            onClick={() => setPhoto(null)}
          >
            Tirar foto
          </Button>
        </div>
      ) : null}

      <input
        ref={inputRef}
        type="file"
        accept="image/jpeg,image/png,image/webp"
        onChange={(event) => void handleFile(event)}
        className="hidden"
        aria-label="Escolher foto"
      />

      <div className="flex flex-wrap items-center justify-between gap-2">
        <Button
          variant="secondary"
          disabled={pending}
          onClick={() => inputRef.current?.click()}
        >
          📷 {photo ? "Trocar foto" : "Adicionar foto"}
        </Button>
        <Button
          type="submit"
          disabled={pending || (!shownSessionId && !photo && !text.trim())}
        >
          {pending ? "Aguarde..." : "Publicar"}
        </Button>
      </div>
    </form>
  );
}
