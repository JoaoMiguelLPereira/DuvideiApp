"use client";

import { useRouter } from "next/navigation";
import { useId, useState, useTransition } from "react";

import { parseYouTubeId } from "@respondeaki/core";

import { Button } from "@/components/ui/button";
import { FieldError, Input, Label } from "@/components/ui/form";

/**
 * Cola, troca ou tira o vídeo do YouTube de uma aula, ou de uma parte dela
 * (só admins). Serve ao painel admin e à própria página da aula. Para trocar
 * de aula ou de parte, mude a `key`.
 */
export function LessonVideoForm({
  courseSlug,
  lessonSlug,
  sectionId = "",
  initialUrl = "",
  initialFree = false,
  removable,
  codeVideo,
}: {
  courseSlug: string;
  lessonSlug: string;
  /** parte da aula (id da seção); vazio = a aula inteira */
  sectionId?: string;
  initialUrl?: string;
  initialFree?: boolean;
  /** a aula tem vídeo posto pelo site, que dá para tirar */
  removable: boolean;
  /** a aula também tem vídeo no campo `video` do código */
  codeVideo?: boolean;
}) {
  const router = useRouter();
  const id = useId();
  const [url, setUrl] = useState(initialUrl);
  const [free, setFree] = useState(initialFree);
  const [error, setError] = useState<string | null>(null);
  const [saved, setSaved] = useState<string | null>(null);
  const [pending, startTransition] = useTransition();

  function send(method: "PUT" | "DELETE") {
    setError(null);
    setSaved(null);
    if (method === "PUT" && !parseYouTubeId(url)) {
      setError("Cole um link do YouTube (youtube.com/watch?v=…, youtu.be/…) ou o ID do vídeo.");
      return;
    }
    startTransition(async () => {
      const response = await fetch("/api/admin/lesson-videos", {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(
          method === "PUT"
            ? { courseSlug, lessonSlug, sectionId, url, free }
            : { courseSlug, lessonSlug, sectionId },
        ),
      }).catch(() => null);
      const data = (await response?.json().catch(() => null)) as { error?: string } | null;
      if (!response?.ok) {
        setError(data?.error ?? "Não deu para salvar. Tente de novo.");
        return;
      }
      if (method === "DELETE") setUrl("");
      setSaved(method === "PUT" ? "Vídeo salvo." : "Vídeo removido.");
      router.refresh();
    });
  }

  return (
    <form
      className="space-y-3"
      onSubmit={(event) => {
        event.preventDefault();
        send("PUT");
      }}
    >
      <div>
        <Label htmlFor={`${id}-url`}>Link do YouTube</Label>
        <Input
          id={`${id}-url`}
          value={url}
          onChange={(event) => setUrl(event.target.value)}
          placeholder="https://youtu.be/…"
          inputMode="url"
          autoComplete="off"
          aria-invalid={error ? true : undefined}
        />
        <FieldError>{error ?? undefined}</FieldError>
      </div>
      <label className="flex items-start gap-2 text-sm text-ink-700">
        <input
          type="checkbox"
          checked={free}
          onChange={(event) => setFree(event.target.checked)}
          className="mt-0.5 size-4 accent-brand-600"
        />
        <span>
          Liberar para todos
          <span className="block text-xs text-ink-500">
            Sem isso, só quem é premium assiste. Use para deixar uma aula de amostra.
          </span>
        </span>
      </label>
      <div className="flex flex-wrap items-center gap-2">
        <Button type="submit" size="sm" disabled={pending}>
          {pending ? "Salvando…" : "Salvar vídeo"}
        </Button>
        {removable ? (
          <Button
            variant="secondary"
            size="sm"
            disabled={pending}
            onClick={() => {
              if (confirm(sectionId ? "Tirar o vídeo desta parte?" : "Tirar o vídeo desta aula?")) {
                send("DELETE");
              }
            }}
          >
            Remover
          </Button>
        ) : null}
        <span className="text-sm text-emerald-700" aria-live="polite">
          {saved}
        </span>
      </div>
      {codeVideo ? (
        <p className="text-xs text-ink-500">
          {removable
            ? "Esta aula também tem um vídeo no código. Ele volta a aparecer se você remover o daqui."
            : "Esta aula já tem um vídeo no código. O que você salvar aqui passa na frente dele."}
        </p>
      ) : null}
    </form>
  );
}
