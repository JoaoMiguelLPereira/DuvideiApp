"use client";

import { useRouter } from "next/navigation";
import { useRef, useState, type ChangeEvent } from "react";

import { AVATAR_SIZE } from "@respondeaki/core";

import { Avatar } from "@/components/avatar";
import { Alert } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

/** Recorta o centro em um quadrado e reduz para um JPEG pequeno. */
async function cropToAvatar(file: File): Promise<Blob> {
  const bitmap = await createImageBitmap(file).catch(() => null);
  if (!bitmap) {
    throw new Error("Não consegui ler essa imagem. Use JPG, PNG ou WebP.");
  }

  const side = Math.min(bitmap.width, bitmap.height);
  const canvas = document.createElement("canvas");
  canvas.width = AVATAR_SIZE;
  canvas.height = AVATAR_SIZE;

  const context = canvas.getContext("2d");
  if (!context) throw new Error("Seu navegador não conseguiu abrir a imagem.");

  // JPEG não tem transparência: sem isto o fundo de um PNG ficaria preto
  context.fillStyle = "#ffffff";
  context.fillRect(0, 0, AVATAR_SIZE, AVATAR_SIZE);
  context.imageSmoothingQuality = "high";
  context.drawImage(
    bitmap,
    (bitmap.width - side) / 2,
    (bitmap.height - side) / 2,
    side,
    side,
    0,
    0,
    AVATAR_SIZE,
    AVATAR_SIZE,
  );
  bitmap.close();

  const blob = await new Promise<Blob | null>((resolve) =>
    canvas.toBlob(resolve, "image/jpeg", 0.85),
  );
  if (!blob) throw new Error("Seu navegador não conseguiu abrir a imagem.");
  return blob;
}

export function AvatarEditor({
  name,
  avatarUrl,
}: {
  name: string;
  avatarUrl: string | null;
}) {
  const router = useRouter();
  const inputRef = useRef<HTMLInputElement>(null);
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function run(send: () => Promise<Response>) {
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
    } catch (requestError) {
      setError(
        requestError instanceof Error
          ? requestError.message
          : "Erro inesperado.",
      );
    } finally {
      setPending(false);
    }
  }

  function handleFile(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    event.target.value = ""; // permite escolher o mesmo arquivo de novo
    if (!file) return;

    void run(async () =>
      fetch("/api/me/avatar", {
        method: "PUT",
        headers: { "Content-Type": "image/jpeg" },
        body: await cropToAvatar(file),
      }),
    );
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
            JPG, PNG ou WebP. A foto é recortada em um quadrado.
          </p>
        </div>
      </div>
    </div>
  );
}
