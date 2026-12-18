"use client";

import { useRouter } from "next/navigation";
import { useRef, useState } from "react";

import { Alert } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { FieldHint, Input, Label, Textarea } from "@/components/ui/form";

const ACCEPT = "application/pdf,image/jpeg,image/png,image/webp";
const TYPES = new Set(ACCEPT.split(","));

type Role = "prova" | "gabarito";

async function postJson<T>(url: string, body: unknown): Promise<T> {
  const response = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  const payload = (await response.json().catch(() => null)) as (T & { error?: string }) | null;
  if (!response.ok || !payload) {
    throw new Error(payload?.error ?? "Não foi possível enviar. Tente de novo.");
  }
  return payload;
}

export function ExamSubmissionForm({
  maxFiles,
  maxSizeMb,
}: {
  maxFiles: number;
  maxSizeMb: number;
}) {
  const router = useRouter();
  const formRef = useRef<HTMLFormElement>(null);
  const [examFiles, setExamFiles] = useState<File[]>([]);
  const [keyFiles, setKeyFiles] = useState<File[]>([]);
  const [hasAnswerKey, setHasAnswerKey] = useState(false);
  const [busy, setBusy] = useState(false);
  const [label, setLabel] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [done, setDone] = useState(false);

  function check(files: File[]): string | null {
    for (const file of files) {
      if (!TYPES.has(file.type)) return `"${file.name}" não é PDF nem foto (JPG, PNG, WEBP).`;
      if (file.size > maxSizeMb * 1024 * 1024) return `"${file.name}" passa de ${maxSizeMb} MB.`;
    }
    return null;
  }

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    setDone(false);
    const data = new FormData(event.currentTarget);

    const all: { file: File; role: Role }[] = [
      ...examFiles.map((file) => ({ file, role: "prova" as const })),
      ...keyFiles.map((file) => ({ file, role: "gabarito" as const })),
    ];
    if (examFiles.length === 0) return setError("Anexe a prova (PDF ou fotos).");
    if (all.length > maxFiles) return setError(`Envie no máximo ${maxFiles} arquivos.`);
    const invalid = check(all.map((item) => item.file));
    if (invalid) return setError(invalid);

    setBusy(true);
    try {
      const uploaded: { key: string; name: string; role: Role }[] = [];
      for (const [index, { file, role }] of all.entries()) {
        setLabel(`Enviando arquivo ${index + 1} de ${all.length}...`);
        const { uploadUrl, key } = await postJson<{ uploadUrl: string; key: string }>(
          "/api/exam-submissions/upload-url",
          { filename: file.name, size: file.size, contentType: file.type },
        );
        const put = await fetch(uploadUrl, {
          method: "PUT",
          headers: { "Content-Type": file.type },
          body: file,
        });
        if (!put.ok) throw new Error(`Falha ao enviar "${file.name}".`);
        uploaded.push({ key, name: file.name, role });
      }

      setLabel("Finalizando...");
      await postJson("/api/exam-submissions", {
        institution: String(data.get("institution") ?? ""),
        courseName: String(data.get("courseName") ?? ""),
        examLabel: String(data.get("examLabel") ?? ""),
        notes: String(data.get("notes") ?? "") || null,
        hasAnswerKey: hasAnswerKey || keyFiles.length > 0,
        files: uploaded,
      });

      formRef.current?.reset();
      setExamFiles([]);
      setKeyFiles([]);
      setHasAnswerKey(false);
      setDone(true);
      router.refresh();
    } catch (submitError) {
      setError(submitError instanceof Error ? submitError.message : "Erro inesperado.");
    } finally {
      setBusy(false);
      setLabel("");
    }
  }

  return (
    <form ref={formRef} onSubmit={onSubmit} className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <Label htmlFor="institution">Faculdade</Label>
          <Input id="institution" name="institution" required maxLength={120} placeholder="Ex.: UFRJ" />
        </div>
        <div>
          <Label htmlFor="courseName">Matéria</Label>
          <Input id="courseName" name="courseName" required maxLength={120} placeholder="Ex.: Cálculo 1" />
        </div>
      </div>

      <div>
        <Label htmlFor="examLabel">Qual prova</Label>
        <Input id="examLabel" name="examLabel" required maxLength={80} placeholder="Ex.: P1 2024.1, Prova final 2023.2" />
      </div>

      <div>
        <Label htmlFor="examFiles">Arquivos da prova</Label>
        <Input
          id="examFiles"
          type="file"
          accept={ACCEPT}
          multiple
          className="h-auto py-2"
          onChange={(event) => setExamFiles(Array.from(event.target.files ?? []))}
        />
        <FieldHint>PDF ou fotos das páginas. Pode escolher vários arquivos de uma vez.</FieldHint>
      </div>

      <label className="flex items-center gap-2 text-sm text-ink-700">
        <input
          type="checkbox"
          className="size-4 rounded border-ink-300"
          checked={hasAnswerKey}
          onChange={(event) => setHasAnswerKey(event.target.checked)}
        />
        Tenho o gabarito
      </label>

      {hasAnswerKey ? (
        <div>
          <Label htmlFor="keyFiles">Gabarito (opcional se já está na prova)</Label>
          <Input
            id="keyFiles"
            type="file"
            accept={ACCEPT}
            multiple
            className="h-auto py-2"
            onChange={(event) => setKeyFiles(Array.from(event.target.files ?? []))}
          />
        </div>
      ) : null}

      <div>
        <Label htmlFor="notes">Observações (opcional)</Label>
        <Textarea
          id="notes"
          name="notes"
          maxLength={1000}
          rows={3}
          placeholder="Ex.: professor, turma, questões que caíram de novo, se o gabarito é oficial..."
        />
      </div>

      {error ? <Alert tone="error">{error}</Alert> : null}
      {done ? (
        <Alert tone="success">
          Recebemos sua prova! A equipe vai analisar e você acompanha o status logo abaixo.
        </Alert>
      ) : null}

      <Button type="submit" disabled={busy}>
        {busy ? label || "Enviando..." : "Mandar para a equipe"}
      </Button>
    </form>
  );
}
