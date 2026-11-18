"use client";

import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";

import { DOCUMENT_TYPES, documentTypeLabels } from "@respondeaki/core";

import { Alert } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input, Label, Select, Textarea } from "@/components/ui/form";

/** Renderiza a 1ª página do PDF em um webp pequeno (melhor esforço). */
async function generateThumbnail(file: File): Promise<Blob | null> {
  try {
    const [pdfjs, workerModule] = await Promise.all([
      import("pdfjs-dist"),
      import("pdfjs-dist/build/pdf.worker.min.mjs?url"),
    ]);

    pdfjs.GlobalWorkerOptions.workerSrc = workerModule.default;

    const data = await file.arrayBuffer();
    const pdf = await pdfjs.getDocument({ data }).promise;
    const page = await pdf.getPage(1);
    const viewport = page.getViewport({ scale: 1 });
    const scale = 320 / viewport.width;
    const scaled = page.getViewport({ scale });

    const canvas = document.createElement("canvas");
    canvas.width = Math.floor(scaled.width);
    canvas.height = Math.floor(scaled.height);
    const context = canvas.getContext("2d");
    if (!context) return null;

    await page.render({ canvas, viewport: scaled }).promise;

    return await new Promise<Blob | null>((resolve) =>
      canvas.toBlob((blob) => resolve(blob), "image/webp", 0.7),
    );
  } catch {
    return null;
  }
}

type Subject = {
  id: string;
  name: string;
  code: string | null;
  course: { name: string; institution: { name: string } };
};

type Status = "idle" | "uploading" | "saving";

export function UploadForm({
  subjects,
  maxSizeMb,
}: {
  subjects: Subject[];
  maxSizeMb: number;
}) {
  const router = useRouter();
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState<string | null>(null);
  const [label, setLabel] = useState("");

  const busy = status !== "idle";

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);

    const form = event.currentTarget;
    const data = new FormData(form);
    const file = data.get("file");

    if (!(file instanceof File) || file.size === 0) {
      setError("Escolha um arquivo PDF.");
      return;
    }
    if (file.size > maxSizeMb * 1024 * 1024) {
      setError(`O PDF deve ter no máximo ${maxSizeMb} MB.`);
      return;
    }

    try {
      setStatus("uploading");
      setLabel("Preparando envio...");

      const uploadResponse = await fetch("/api/documents/upload-url", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ filename: file.name, size: file.size }),
      });
      const upload = (await uploadResponse.json().catch(() => null)) as
        | { uploadUrl?: string; fileKey?: string; error?: string }
        | null;

      if (!uploadResponse.ok || !upload?.uploadUrl || !upload.fileKey) {
        throw new Error(upload?.error ?? "Falha ao preparar o envio.");
      }

      setLabel("Enviando o PDF...");
      const putResponse = await fetch(upload.uploadUrl, {
        method: "PUT",
        headers: { "Content-Type": "application/pdf" },
        body: file,
      });

      if (!putResponse.ok) {
        throw new Error("Falha ao enviar o arquivo para o storage.");
      }

      // Thumbnail da 1ª página (opcional, não bloqueia o envio)
      let thumbnailKey: string | undefined;
      try {
        setLabel("Gerando a capa do PDF...");
        const thumbnail = await generateThumbnail(file);
        if (thumbnail) {
          const thumbResponse = await fetch("/api/documents/thumbnail-url", {
            method: "POST",
          });
          const thumb = (await thumbResponse.json().catch(() => null)) as {
            uploadUrl?: string;
            fileKey?: string;
          } | null;

          if (thumbResponse.ok && thumb?.uploadUrl && thumb.fileKey) {
            const thumbPut = await fetch(thumb.uploadUrl, {
              method: "PUT",
              headers: { "Content-Type": "image/webp" },
              body: thumbnail,
            });
            if (thumbPut.ok) thumbnailKey = thumb.fileKey;
          }
        }
      } catch {
        thumbnailKey = undefined;
      }

      setStatus("saving");
      setLabel("Validando o PDF e salvando...");

      const createResponse = await fetch("/api/documents", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fileKey: upload.fileKey,
          thumbnailKey,
          subjectId: data.get("subjectId"),
          type: data.get("type"),
          title: data.get("title"),
          description: data.get("description") || undefined,
        }),
      });
      const created = (await createResponse.json().catch(() => null)) as
        | { id?: string; error?: string }
        | null;

      if (!createResponse.ok || !created?.id) {
        throw new Error(created?.error ?? "Não foi possível salvar o documento.");
      }

      router.push(`/biblioteca/${created.id}`);
    } catch (submitError) {
      setError(
        submitError instanceof Error
          ? submitError.message
          : "Erro inesperado ao enviar.",
      );
      setStatus("idle");
      setLabel("");
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {error ? <Alert tone="error">{error}</Alert> : null}

      <div>
        <Label htmlFor="title">Título</Label>
        <Input
          id="title"
          name="title"
          placeholder="Ex.: P1 de Cálculo I — 2025.1 com gabarito"
          maxLength={120}
          required
        />
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <Label htmlFor="subjectId">Matéria</Label>
          <Select id="subjectId" name="subjectId" required defaultValue="">
            <option value="" disabled>
              Selecione a matéria
            </option>
            {subjects.map((subject) => (
              <option key={subject.id} value={subject.id}>
                {subject.course.name} · {subject.name}
                {subject.code ? ` (${subject.code})` : ""}
              </option>
            ))}
          </Select>
        </div>

        <div>
          <Label htmlFor="type">Tipo de material</Label>
          <Select id="type" name="type" required defaultValue="PROVA">
            {DOCUMENT_TYPES.map((value) => (
              <option key={value} value={value}>
                {documentTypeLabels[value]}
              </option>
            ))}
          </Select>
        </div>
      </div>

      <div>
        <Label htmlFor="description">Descrição (opcional)</Label>
        <Textarea
          id="description"
          name="description"
          maxLength={1000}
          placeholder="Professor, semestre, se tem gabarito, o que cai..."
        />
      </div>

      <div>
        <Label htmlFor="file">Arquivo PDF</Label>
        <input
          id="file"
          name="file"
          type="file"
          accept="application/pdf,.pdf"
          required
          className="block w-full rounded-xl border border-dashed border-ink-300 bg-white px-3 py-6 text-sm text-ink-600 file:mr-3 file:rounded-lg file:border-0 file:bg-brand-50 file:px-3 file:py-2 file:text-sm file:font-medium file:text-brand-700 hover:border-brand-400"
        />
        <p className="mt-1.5 text-xs text-ink-400">
          Até {maxSizeMb} MB. Envie apenas material que você tem direito de
          compartilhar.
        </p>
      </div>

      <Button type="submit" disabled={busy} className="w-full sm:w-auto">
        {busy ? label || "Enviando..." : "Enviar PDF"}
      </Button>
    </form>
  );
}
