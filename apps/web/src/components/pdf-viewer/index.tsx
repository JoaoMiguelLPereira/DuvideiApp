"use client";

import { useCallback, useEffect, useRef, useState } from "react";

import { cn } from "@/lib/utils";

import { Flipbook } from "./flipbook";
import { InkProvider, InkToolbar, useInkUndoShortcut } from "./ink";
import { usePdf } from "./pdf";
import { Reader } from "./reader";

type Mode = "leitura" | "livro";

const MODE_KEY = "fokar:pdf:mode";

/** Visualizador da biblioteca: modo Leitura (rolagem) e modo Livro (flipbook). */
export function PdfViewer(props: { documentId: string; title: string }) {
  return (
    <InkProvider documentId={props.documentId}>
      <Viewer {...props} />
    </InkProvider>
  );
}

function UndoShortcut() {
  useInkUndoShortcut();
  return null;
}

function Viewer({ documentId, title }: { documentId: string; title: string }) {
  const [reload, setReload] = useState(0);
  const state = usePdf(`/api/documents/${documentId}/file`, reload);
  const [mode, setMode] = useState<Mode>("leitura");
  const [expanded, setExpanded] = useState(false);
  const shellRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const saved = localStorage.getItem(MODE_KEY);
    if (saved === "livro" || saved === "leitura") setMode(saved);
  }, []);

  function chooseMode(next: Mode) {
    setMode(next);
    localStorage.setItem(MODE_KEY, next);
  }

  const pageKey = `fokar:pdf:${documentId}:page`;
  const savedPage = () => {
    if (typeof window === "undefined") return 1;
    return Math.max(1, Number(localStorage.getItem(pageKey)) || 1);
  };
  const onBookPage = useCallback(
    (page: number) => localStorage.setItem(pageKey, String(page)),
    [pageKey],
  );

  // tela cheia: usa a API nativa quando existe e, no iPhone (sem ela),
  // ocupa a janela inteira
  async function toggleExpanded() {
    const element = shellRef.current;
    if (!expanded) {
      setExpanded(true);
      if (element?.requestFullscreen) {
        await element.requestFullscreen().catch(() => undefined);
      }
    } else {
      setExpanded(false);
      if (document.fullscreenElement) {
        await document.exitFullscreen().catch(() => undefined);
      }
    }
  }

  useEffect(() => {
    const onChange = () => {
      if (!document.fullscreenElement) setExpanded(false);
    };
    document.addEventListener("fullscreenchange", onChange);
    return () => document.removeEventListener("fullscreenchange", onChange);
  }, []);

  useEffect(() => {
    if (!expanded) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape" && !document.fullscreenElement) setExpanded(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
    };
  }, [expanded]);

  return (
    <div
      ref={shellRef}
      className={cn(
        "flex flex-col overflow-hidden bg-surface",
        expanded
          ? "fixed inset-0 z-[70] h-[100dvh]"
          : "h-[min(82dvh,1000px)] min-h-[460px] rounded-2xl border border-ink-200 shadow-sm",
      )}
    >
      <UndoShortcut />
      <div className="flex flex-wrap items-center gap-2 border-b border-ink-200 px-2 py-2 sm:px-3">
        <div
          role="tablist"
          aria-label="Modo de visualização"
          className="flex rounded-lg bg-ink-100 p-0.5"
        >
          {(
            [
              ["leitura", "Leitura"],
              ["livro", "Livro"],
            ] as const
          ).map(([value, label]) => (
            <button
              key={value}
              type="button"
              role="tab"
              aria-selected={mode === value}
              onClick={() => chooseMode(value)}
              className={cn(
                "rounded-md px-3 py-1 text-xs font-medium transition-colors",
                mode === value
                  ? "bg-surface text-ink-900 shadow-sm"
                  : "text-ink-500 hover:text-ink-800",
              )}
            >
              {label}
            </button>
          ))}
        </div>

        {state.status === "ready" ? <InkToolbar /> : null}

        <p className="min-w-0 flex-1 truncate text-sm font-medium text-ink-700 max-lg:hidden">
          {title}
        </p>

        <a
          href={`/api/documents/${documentId}/file?download=1`}
          className="ml-auto rounded-lg px-2.5 py-1.5 text-xs font-medium text-ink-600 hover:bg-ink-100 lg:ml-0"
        >
          Baixar
        </a>
        <button
          type="button"
          onClick={() => void toggleExpanded()}
          aria-pressed={expanded}
          className="rounded-lg px-2.5 py-1.5 text-xs font-medium text-ink-600 hover:bg-ink-100"
        >
          {expanded ? "Sair da tela cheia" : "Tela cheia"}
        </button>
      </div>

      <div className="min-h-0 flex-1">
        {state.status === "loading" ? (
          <div className="grid h-full place-items-center bg-ink-100 p-6">
            <div className="w-full max-w-xs text-center">
              <p className="text-sm text-ink-600">Abrindo o PDF…</p>
              <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-ink-200">
                <div
                  className={cn(
                    "h-full rounded-full bg-brand-500 transition-[width]",
                    state.progress === null && "w-1/3 animate-pulse",
                  )}
                  style={
                    state.progress === null
                      ? undefined
                      : { width: `${Math.round(state.progress * 100)}%` }
                  }
                />
              </div>
            </div>
          </div>
        ) : state.status === "error" ? (
          <div className="grid h-full place-items-center bg-ink-100 p-6">
            <div className="max-w-sm text-center">
              <p className="text-sm text-ink-700">{state.message}</p>
              <div className="mt-4 flex justify-center gap-2">
                <button
                  type="button"
                  onClick={() => setReload((value) => value + 1)}
                  className="rounded-lg bg-ink-900 px-3 py-1.5 text-xs font-medium text-surface"
                >
                  Tentar de novo
                </button>
                <a
                  href={`/api/documents/${documentId}/file?download=1`}
                  className="rounded-lg border border-ink-300 px-3 py-1.5 text-xs font-medium text-ink-700"
                >
                  Baixar o PDF
                </a>
              </div>
            </div>
          </div>
        ) : mode === "leitura" ? (
          <Reader pdf={state.pdf} aspect={state.aspect} documentId={documentId} />
        ) : (
          <Flipbook
            pdf={state.pdf}
            aspect={state.aspect}
            startPage={savedPage()}
            onPageChange={onBookPage}
          />
        )}
      </div>
    </div>
  );
}
