"use client";

import { useEffect, useState } from "react";

import { downloadedCourses, downloadPages, offlineSupported } from "@/lib/offline-pages";

const dateFormat = new Intl.DateTimeFormat("pt-BR", { day: "2-digit", month: "2-digit" });

/** "Baixar para estudar offline": guarda todas as aulas da matéria no aparelho. */
export function OfflineDownload({ courseSlug, urls }: { courseSlug: string; urls: string[] }) {
  const [supported, setSupported] = useState(false);
  const [savedAt, setSavedAt] = useState<string | null>(null);
  const [progress, setProgress] = useState<{ done: number; total: number } | null>(null);
  const [message, setMessage] = useState<string | null>(null);

  useEffect(() => {
    setSupported(offlineSupported());
    setSavedAt(downloadedCourses()[courseSlug] ?? null);
  }, [courseSlug]);

  if (!supported) return null;

  async function download() {
    setMessage(null);
    setProgress({ done: 0, total: urls.length });
    const ok = await downloadPages(courseSlug, urls, (done, total) => setProgress({ done, total }));
    setProgress(null);
    if (ok === urls.length) {
      setSavedAt(new Date().toISOString());
      setMessage("Pronto! As aulas abrem mesmo sem internet.");
    } else if (ok > 0) {
      setSavedAt(new Date().toISOString());
      setMessage(`${ok} de ${urls.length} páginas guardadas. Tente de novo com uma conexão melhor.`);
    } else {
      setMessage("Não deu para baixar agora. Confira a internet e tente de novo.");
    }
  }

  return (
    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 rounded-xl bg-surface px-4 py-3 text-sm ring-1 ring-ink-200">
      <span aria-hidden="true">📥</span>
      <div className="min-w-0 flex-1">
        <p className="font-medium text-ink-900">Estudar sem internet</p>
        <p className="text-xs text-ink-500">
          {progress
            ? `Baixando ${progress.done} de ${progress.total}...`
            : savedAt
              ? `Aulas guardadas neste aparelho em ${dateFormat.format(new Date(savedAt))}. Baixe de novo para atualizar.`
              : "Guarde as aulas e os exercícios no aparelho para o ônibus ou o metrô."}
        </p>
        {message ? <p className="mt-1 text-xs text-ink-700">{message}</p> : null}
      </div>
      <button
        type="button"
        disabled={progress !== null}
        onClick={() => void download()}
        className="rounded-lg bg-brand-50 px-3 py-1.5 text-sm font-medium text-link-700 ring-1 ring-inset ring-brand-100 hover:bg-brand-100 disabled:opacity-60"
      >
        {progress ? "Baixando..." : savedAt ? "Atualizar" : "Baixar"}
      </button>
    </div>
  );
}
