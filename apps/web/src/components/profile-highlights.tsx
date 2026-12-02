"use client";

import { useRouter } from "next/navigation";
import { useEffect, useRef, useState, type ChangeEvent, type FormEvent } from "react";

import {
  MAX_HIGHLIGHT_CAPTION,
  MAX_PROFILE_HIGHLIGHTS,
  PROFILE_HIGHLIGHT_KIND_LABEL,
  PROFILE_HIGHLIGHT_KINDS,
  type ProfileHighlightKind,
} from "@respondeaki/core";

import { Alert, Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ConfirmButton } from "@/components/ui/confirm-button";
import { Input, Label } from "@/components/ui/form";
import { preparePhoto, type PreparedPhoto } from "@/lib/prepare-photo";
import { cn } from "@/lib/utils";
import type { ProfileHighlightItem } from "@/server/highlights";

/** Fotos fixadas no perfil. Quem é dono do perfil também envia e tira. */
export function ProfileHighlights({
  items,
  isOwn,
  firstName,
}: {
  items: ProfileHighlightItem[];
  isOwn: boolean;
  firstName: string;
}) {
  const router = useRouter();
  const [open, setOpen] = useState<ProfileHighlightItem | null>(null);
  const [adding, setAdding] = useState(false);
  const [removing, setRemoving] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  if (items.length === 0 && !isOwn) return null;

  const canAdd = isOwn && items.length < MAX_PROFILE_HIGHLIGHTS;

  async function remove(item: ProfileHighlightItem) {
    setRemoving(item.id);
    setError(null);
    try {
      const response = await fetch(`/api/highlights/${item.id}`, {
        method: "DELETE",
      });
      if (!response.ok) throw new Error("Não foi possível tirar a foto.");
      router.refresh();
    } catch (removeError) {
      setError(removeError instanceof Error ? removeError.message : "Erro inesperado.");
    } finally {
      setRemoving(null);
    }
  }

  return (
    <Card className="mt-6">
      <CardHeader className="flex flex-row items-center justify-between gap-3">
        <CardTitle>Em destaque</CardTitle>
        {canAdd && !adding ? (
          <Button size="sm" variant="secondary" onClick={() => setAdding(true)}>
            Fixar foto
          </Button>
        ) : null}
      </CardHeader>
      <CardContent className="space-y-4">
        {error ? <Alert tone="error">{error}</Alert> : null}

        {adding ? (
          <HighlightForm
            onDone={() => {
              setAdding(false);
              router.refresh();
            }}
            onCancel={() => setAdding(false)}
          />
        ) : null}

        {items.length === 0 ? (
          adding ? null : (
            <p className="py-4 text-sm text-ink-500">
              Fixe aqui fotos das suas pesquisas, projetos e trabalhos. Quem
              abrir seu perfil vê elas logo de cara.
            </p>
          )
        ) : (
          <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3">
            {items.map((item) => (
              <li key={item.id} className="group relative">
                <button
                  type="button"
                  onClick={() => setOpen(item)}
                  className="block w-full overflow-hidden rounded-xl bg-ink-100 ring-1 ring-ink-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={item.url}
                    alt={item.caption ?? PROFILE_HIGHLIGHT_KIND_LABEL[item.kind]}
                    width={item.width}
                    height={item.height}
                    loading="lazy"
                    className="aspect-square w-full object-cover transition-transform group-hover:scale-[1.02]"
                  />
                </button>
                <div className="mt-1.5 flex items-start gap-2">
                  <Badge className="shrink-0">
                    {PROFILE_HIGHLIGHT_KIND_LABEL[item.kind]}
                  </Badge>
                  {item.caption ? (
                    <p className="line-clamp-2 text-xs leading-5 text-ink-600">
                      {item.caption}
                    </p>
                  ) : null}
                </div>
                {isOwn ? (
                  <ConfirmButton
                    size="xs"
                    variant="secondary"
                    onConfirm={() => void remove(item)}
                    disabled={removing === item.id}
                    aria-label="Tirar foto do perfil"
                    confirmLabel="Tirar mesmo?"
                    className="absolute right-2 top-2 rounded-full bg-black/65 text-white ring-0 opacity-0 transition-opacity hover:bg-black/85 hover:text-white focus-visible:opacity-100 group-hover:opacity-100 [@media(hover:none)]:opacity-100"
                  >
                    {removing === item.id ? "..." : "Tirar"}
                  </ConfirmButton>
                ) : null}
              </li>
            ))}
          </ul>
        )}

        {isOwn && items.length > 0 ? (
          <p className="text-xs text-ink-400">
            {items.length} de {MAX_PROFILE_HIGHLIGHTS} fotos · todo mundo que abre
            seu perfil vê estas fotos.
          </p>
        ) : null}
        {!isOwn && items.length > 0 ? (
          <p className="sr-only">Fotos que {firstName} fixou no perfil.</p>
        ) : null}
      </CardContent>

      {open ? <Lightbox item={open} onClose={() => setOpen(null)} /> : null}
    </Card>
  );
}

function Lightbox({
  item,
  onClose,
}: {
  item: ProfileHighlightItem;
  onClose: () => void;
}) {
  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") onClose();
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={item.caption ?? PROFILE_HIGHLIGHT_KIND_LABEL[item.kind]}
      onClick={onClose}
      className="fixed inset-0 z-50 flex flex-col items-center justify-center gap-3 bg-black/85 p-4"
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={item.url}
        alt={item.caption ?? PROFILE_HIGHLIGHT_KIND_LABEL[item.kind]}
        className="max-h-[80dvh] max-w-full rounded-lg object-contain"
        onClick={(event) => event.stopPropagation()}
      />
      <div className="max-w-xl text-center text-sm text-white">
        <span className="font-semibold">{PROFILE_HIGHLIGHT_KIND_LABEL[item.kind]}</span>
        {item.caption ? <span className="text-white/80"> · {item.caption}</span> : null}
      </div>
      <button
        type="button"
        onClick={onClose}
        className="absolute right-4 top-4 rounded-full bg-white/10 px-3 py-1 text-sm text-white hover:bg-white/20"
      >
        Fechar
      </button>
    </div>
  );
}

function HighlightForm({
  onDone,
  onCancel,
}: {
  onDone: () => void;
  onCancel: () => void;
}) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [kind, setKind] = useState<ProfileHighlightKind>("RESEARCH");
  const [caption, setCaption] = useState("");
  const [photo, setPhoto] = useState<(PreparedPhoto & { url: string }) | null>(null);
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const photoUrl = photo?.url;
  useEffect(() => {
    if (!photoUrl) return;
    return () => URL.revokeObjectURL(photoUrl);
  }, [photoUrl]);

  async function handleFile(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    event.target.value = "";
    if (!file) return;
    setError(null);
    setPending(true);
    try {
      const prepared = await preparePhoto(file);
      setPhoto({ ...prepared, url: URL.createObjectURL(prepared.blob) });
    } catch (photoError) {
      setError(photoError instanceof Error ? photoError.message : "Erro inesperado.");
    } finally {
      setPending(false);
    }
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!photo) {
      setError("Escolha uma foto.");
      return;
    }
    setPending(true);
    setError(null);
    try {
      const form = new FormData();
      form.set("kind", kind);
      if (caption.trim()) form.set("caption", caption.trim());
      form.set("photo", photo.blob, "foto.jpg");
      form.set("photoWidth", String(photo.width));
      form.set("photoHeight", String(photo.height));

      const response = await fetch("/api/me/highlights", {
        method: "POST",
        body: form,
      });
      if (!response.ok) {
        const data = (await response.json().catch(() => null)) as {
          error?: string;
        } | null;
        throw new Error(data?.error ?? "Não foi possível fixar a foto.");
      }
      onDone();
    } catch (submitError) {
      setError(submitError instanceof Error ? submitError.message : "Erro inesperado.");
    } finally {
      setPending(false);
    }
  }

  return (
    <form
      onSubmit={submit}
      className="space-y-4 rounded-xl border border-ink-200 p-4"
    >
      {error ? <Alert tone="error">{error}</Alert> : null}

      <div className="flex flex-col gap-4 sm:flex-row">
        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          disabled={pending}
          className="flex aspect-square w-full shrink-0 items-center justify-center overflow-hidden rounded-xl border-2 border-dashed border-ink-200 text-sm text-ink-500 hover:border-brand-300 hover:text-link-700 sm:w-40"
        >
          {photo ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={photo.url} alt="" className="size-full object-cover" />
          ) : pending ? (
            "Preparando..."
          ) : (
            "Escolher foto"
          )}
        </button>
        <input
          ref={inputRef}
          type="file"
          accept="image/jpeg,image/png,image/webp"
          onChange={handleFile}
          className="sr-only"
          tabIndex={-1}
        />

        <div className="flex-1 space-y-4">
          <fieldset>
            <legend className="mb-1.5 text-sm font-medium text-ink-700">
              Do que é?
            </legend>
            <div className="flex flex-wrap gap-2">
              {PROFILE_HIGHLIGHT_KINDS.map((option) => (
                <label
                  key={option}
                  className={cn(
                    "inline-flex min-h-9 cursor-pointer items-center rounded-full px-3.5 py-1.5 text-sm font-medium ring-1 ring-inset transition-colors has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-brand-500",
                    kind === option
                      ? "bg-brand-50 text-link-700 ring-brand-200"
                      : "text-ink-600 ring-ink-200 hover:bg-ink-100",
                  )}
                >
                  <input
                    type="radio"
                    name="highlight-kind"
                    value={option}
                    checked={kind === option}
                    onChange={() => setKind(option)}
                    className="sr-only"
                  />
                  {PROFILE_HIGHLIGHT_KIND_LABEL[option]}
                </label>
              ))}
            </div>
          </fieldset>

          <div>
            <Label htmlFor="highlight-caption">Legenda (opcional)</Label>
            <Input
              id="highlight-caption"
              value={caption}
              maxLength={MAX_HIGHLIGHT_CAPTION}
              onChange={(event) => setCaption(event.target.value)}
              placeholder="Ex.: Pôster da minha IC sobre biodiesel"
            />
          </div>
        </div>
      </div>

      <div className="flex justify-end gap-2">
        <Button type="button" variant="ghost" size="sm" onClick={onCancel}>
          Cancelar
        </Button>
        <Button type="submit" size="sm" disabled={pending || !photo}>
          {pending ? "Enviando..." : "Fixar no perfil"}
        </Button>
      </div>
    </form>
  );
}
