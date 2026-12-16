"use client";

import { useRouter } from "next/navigation";
import { useRef, useState, type ChangeEvent } from "react";

import { Avatar } from "@/components/avatar";
import { Alert } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

import { AvatarCropDialog } from "./avatar-crop-dialog";

export function AvatarEditor({
  name,
  avatarUrl,
}: {
  name: string;
  avatarUrl: string | null;
}) {
  const router = useRouter();
  const inputRef = useRef<HTMLInputElement>(null);
  const [draftFile, setDraftFile] = useState<File | null>(null);
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function run(send: () => Promise<Response>): Promise<boolean> {
    setPending(true);
    setError(null);

    try {
      const response = await send();
      if (!response.ok) {
        const data = (await response.json().catch(() => null)) as {
          error?: string;
        } | null;
        throw new Error(data?.error ?? "Não foi possível salvar a foto.");
      }
      router.refresh();
      return true;
    } catch (requestError) {
      setError(
        requestError instanceof Error
          ? requestError.message
          : "Erro inesperado.",
      );
      return false;
    } finally {
      setPending(false);
    }
  }

  function handleFile(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    event.target.value = ""; // permite escolher o mesmo arquivo de novo
    if (!file) return;
    setError(null);
    setDraftFile(file);
  }

  async function handleCropped(blob: Blob) {
    await run(() =>
      fetch("/api/me/avatar", {
        method: "PUT",
        headers: { "Content-Type": "image/jpeg" },
        body: blob,
      }),
    );
    setDraftFile(null);
  }

  return (
    <div className="space-y-4">
      {error ? <Alert tone="error">{error}</Alert> : null}

      <div className="flex items-center gap-4 sm:gap-5">
        <Avatar
          src={avatarUrl}
          name={name}
          className="size-16 rounded-2xl text-xl sm:size-20 sm:text-2xl"
        />

        <div>
          <input
            ref={inputRef}
            type="file"
            accept="image/jpeg,image/png,image/webp"
            onChange={handleFile}
            className="hidden"
            aria-label="Escolher foto de perfil"
          />
          <div className="flex flex-wrap gap-2">
            <Button
              size="sm"
              disabled={pending}
              onClick={() => inputRef.current?.click()}
            >
              {pending
                ? "Salvando..."
                : avatarUrl
                  ? "Trocar foto"
                  : "Adicionar foto"}
            </Button>
            {avatarUrl ? (
              <Button
                size="sm"
                variant="ghost"
                disabled={pending}
                onClick={() =>
                  void run(() => fetch("/api/me/avatar", { method: "DELETE" }))
                }
              >
                Remover
              </Button>
            ) : null}
          </div>
          <p className="mt-2 text-xs text-ink-400">
            JPG, PNG ou WebP. Você pode recortar e dar zoom antes de salvar.
          </p>
        </div>
      </div>

      {draftFile ? (
        <AvatarCropDialog
          file={draftFile}
          saving={pending}
          onCancel={() => setDraftFile(null)}
          onConfirm={(blob) => void handleCropped(blob)}
        />
      ) : null}
    </div>
  );
}
