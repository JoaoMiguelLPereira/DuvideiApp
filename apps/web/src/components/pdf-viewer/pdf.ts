"use client";

import { useEffect, useState } from "react";
import type { PDFDocumentProxy, PDFPageProxy } from "pdfjs-dist";

type Pdfjs = typeof import("pdfjs-dist");

let pdfjsPromise: Promise<Pdfjs> | null = null;

/**
 * Carrega o pdf.js uma vez só, sob demanda e só no browser. Módulo e worker
 * vêm de public/pdfjs (copiados por scripts/copy-pdfjs.mjs) sem passar pelo
 * webpack: a versão empacotada travava ao abrir o documento.
 */
export function loadPdfjs(): Promise<Pdfjs> {
  pdfjsPromise ??= (
    import(/* webpackIgnore: true */ "/pdfjs/pdf.min.mjs" as string) as Promise<Pdfjs>
  ).then((pdfjs) => {
    pdfjs.GlobalWorkerOptions.workerSrc = "/pdfjs/pdf.worker.min.mjs";
    return pdfjs;
  });
  pdfjsPromise.catch(() => {
    pdfjsPromise = null; // permite tentar de novo
  });
  return pdfjsPromise;
}

export type PdfState =
  | { status: "loading"; progress: number | null }
  | { status: "error"; message: string }
  | { status: "ready"; pdf: PDFDocumentProxy; aspect: number };

/** Abre o PDF da rota protegida; `reload` muda para tentar de novo. */
export function usePdf(url: string, reload = 0): PdfState {
  const [state, setState] = useState<PdfState>({
    status: "loading",
    progress: null,
  });

  useEffect(() => {
    let cancelled = false;
    let destroy: (() => Promise<void>) | null = null;
    setState({ status: "loading", progress: null });

    loadPdfjs()
      .then(async (pdfjs) => {
        if (cancelled) return;
        const task = pdfjs.getDocument({ url, withCredentials: true });
        destroy = () => task.destroy();
        task.onProgress = ({ loaded, total }: { loaded: number; total: number }) => {
          if (!cancelled && total > 0) {
            setState({ status: "loading", progress: Math.min(1, loaded / total) });
          }
        };
        const pdf = await task.promise;
        const first = await pdf.getPage(1);
        const viewport = first.getViewport({ scale: 1 });
        if (!cancelled) {
          setState({ status: "ready", pdf, aspect: viewport.width / viewport.height });
        }
      })
      .catch((error: unknown) => {
        if (cancelled) return;
        console.warn("[pdf-viewer] falha ao abrir o PDF:", error);
        const status =
          typeof error === "object" && error && "status" in error
            ? Number((error as { status: unknown }).status)
            : 0;
        setState({
          status: "error",
          message:
            status === 429
              ? "Muitas aberturas seguidas. Espere alguns segundos e tente de novo."
              : status === 401 || status === 403
                ? "Sua sessão expirou ou o e-mail não foi confirmado. Entre de novo para ver o material."
                : status === 404
                  ? "Este material não está mais disponível."
                  : "Não foi possível abrir o PDF aqui. Tente de novo ou baixe o arquivo.",
        });
      });

    return () => {
      cancelled = true;
      void destroy?.();
    };
  }, [url, reload]);

  return state;
}

/** Densidade de pixels limitada: nitidez sem estourar a memória do celular. */
export function pixelRatio(): number {
  return Math.min(typeof window === "undefined" ? 1 : window.devicePixelRatio || 1, 2);
}

/**
 * Desenha a página num canvas com `cssWidth` de largura. Devolve a página e o
 * viewport em CSS px (para a camada de texto) e uma função que cancela.
 */
/**
 * Limite de pixels por canvas. O Safari (iPhone/iPad e, em alguns casos, Mac)
 * não desenha canvas acima de ~16,7 milhões de pixels: a página sairia em
 * branco. Abaixo disso com folga, reduzindo a nitidez só no zoom extremo.
 */
const MAX_CANVAS_PIXELS = 16_000_000;

export function drawPage(
  page: PDFPageProxy,
  canvas: HTMLCanvasElement,
  cssWidth: number,
) {
  const base = page.getViewport({ scale: 1 });
  const scale = cssWidth / base.width;
  const cssViewport = page.getViewport({ scale });
  let density = pixelRatio();
  const pixels = base.width * base.height * (scale * density) ** 2;
  if (pixels > MAX_CANVAS_PIXELS) density *= Math.sqrt(MAX_CANVAS_PIXELS / pixels);
  const viewport = page.getViewport({ scale: scale * density });

  canvas.width = Math.max(1, Math.floor(viewport.width));
  canvas.height = Math.max(1, Math.floor(viewport.height));

  const task = page.render({ canvas, viewport });
  return { cssViewport, promise: task.promise, cancel: () => task.cancel() };
}

/** Normaliza para busca: sem acento, sem caixa, espaços simples. */
export function normalizeText(value: string): string {
  return value
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/\s+/g, " ");
}
