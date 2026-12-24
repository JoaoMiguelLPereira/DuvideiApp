"use client";

import {
  memo,
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type FormEvent,
  type KeyboardEvent,
} from "react";
import type { PDFDocumentProxy } from "pdfjs-dist";

import { cn } from "@/lib/utils";

import { InkLayer } from "./ink";
import { drawPage, loadPdfjs, normalizeText } from "./pdf";

const ZOOMS = [0.5, 0.75, 1, 1.25, 1.5, 2, 2.5, 3];
const MAX_FIT_WIDTH = 920;

type SearchHit = { page: number; snippet: string };

/** Uma página: só desenha quando está perto da tela e libera quando sai. */
const PageView = memo(function PageView({
  pdf,
  pageNumber,
  width,
  aspect,
  root,
  query,
  withText,
}: {
  pdf: PDFDocumentProxy;
  pageNumber: number;
  width: number;
  aspect: number;
  root: HTMLElement | null;
  query: string;
  withText: boolean;
}) {
  const boxRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const [near, setNear] = useState(false);
  const [ratio, setRatio] = useState(aspect);
  const [drawn, setDrawn] = useState(false);

  useEffect(() => {
    const box = boxRef.current;
    if (!box) return;
    const observer = new IntersectionObserver(
      ([entry]) => setNear(Boolean(entry?.isIntersecting)),
      { root, rootMargin: "900px 0px" },
    );
    observer.observe(box);
    return () => observer.disconnect();
  }, [root]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const text = textRef.current;
    if (!canvas) return;

    if (!near) {
      // libera a memória do bitmap das páginas longe da tela
      canvas.width = 0;
      canvas.height = 0;
      if (text) text.replaceChildren();
      setDrawn(false);
      return;
    }

    let cancelled = false;
    let cancelDraw: (() => void) | null = null;

    // espera o zoom "assentar" antes de redesenhar
    const timer = window.setTimeout(async () => {
      try {
        const page = await pdf.getPage(pageNumber);
        if (cancelled) return;
        const base = page.getViewport({ scale: 1 });
        setRatio(base.width / base.height);

        const draw = drawPage(page, canvas, width);
        cancelDraw = draw.cancel;
        await draw.promise;
        if (cancelled) return;
        setDrawn(true);

        if (withText && text) {
          const pdfjs = await loadPdfjs();
          const content = await page.getTextContent();
          if (cancelled) return;
          text.replaceChildren();
          text.style.setProperty("--total-scale-factor", String(draw.cssViewport.scale));
          const layer = new pdfjs.TextLayer({
            textContentSource: content,
            container: text,
            viewport: draw.cssViewport,
          });
          await layer.render();
          if (cancelled) return;
          markHits(text, query);
        }
      } catch {
        // render cancelado por zoom/rolagem: o próximo ciclo desenha de novo
      }
    }, drawn ? 120 : 0);

    return () => {
      cancelled = true;
      window.clearTimeout(timer);
      cancelDraw?.();
    };
    // `drawn` e `query` ficam de fora: não devem disparar um novo desenho
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [near, width, pdf, pageNumber, withText]);

  useEffect(() => {
    if (textRef.current) markHits(textRef.current, query);
  }, [query]);

  return (
    <div
      ref={boxRef}
      data-page={pageNumber}
      className="relative mx-auto bg-white shadow-[0_1px_3px_rgba(0,0,0,.12),0_8px_24px_-12px_rgba(0,0,0,.35)]"
      style={{ width, height: width / ratio }}
    >
      <canvas
        ref={canvasRef}
        aria-hidden
        className={cn("block h-full w-full", drawn ? "opacity-100" : "opacity-0")}
      />
      {!drawn ? (
        <div className="absolute inset-0 grid place-items-center text-xs text-ink-300">
          {pageNumber}
        </div>
      ) : null}
      {withText ? (
        <div
          ref={textRef}
          className="textLayer"
          style={{ ["--scale-round-x" as string]: "1px", ["--scale-round-y" as string]: "1px" }}
        />
      ) : null}
      <InkLayer page={pageNumber} interactive={withText} />
    </div>
  );
});

function markHits(container: HTMLElement, query: string) {
  const needle = normalizeText(query.trim());
  container.querySelectorAll("span").forEach((span) => {
    const hit =
      needle.length >= 2 &&
      normalizeText(span.textContent ?? "").includes(needle);
    span.classList.toggle("fokar-hit", hit);
  });
}

function savedPageKey(documentId: string) {
  return `fokar:pdf:${documentId}:page`;
}

/** Modo Leitura: rolagem contínua com navegação, zoom, miniaturas e busca. */
export function Reader({
  pdf,
  aspect,
  documentId,
}: {
  pdf: PDFDocumentProxy;
  aspect: number;
  documentId: string;
}) {
  const numPages = pdf.numPages;
  const scrollRef = useRef<HTMLDivElement>(null);
  const [scroller, setScroller] = useState<HTMLDivElement | null>(null);
  const [fitWidth, setFitWidth] = useState(0);
  const [zoom, setZoom] = useState(1);
  const [page, setPage] = useState(1);
  const [pageInput, setPageInput] = useState("1");
  const [panel, setPanel] = useState<"none" | "pages" | "search">("none");
  const [resume, setResume] = useState<number | null>(null);

  const [query, setQuery] = useState("");
  const [activeQuery, setActiveQuery] = useState("");
  const [hits, setHits] = useState<SearchHit[] | null>(null);
  const [searching, setSearching] = useState(false);
  const textCache = useRef(new Map<number, string>());

  const width = Math.max(120, Math.round(fitWidth * zoom));

  // largura útil da área de leitura (acompanha painel lateral e redimensionamento)
  useLayoutEffect(() => {
    const element = scrollRef.current;
    if (!element) return;
    setScroller(element);
    const update = () =>
      setFitWidth(Math.min(MAX_FIT_WIDTH, element.clientWidth - 32));
    update();
    const observer = new ResizeObserver(update);
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  // painel de miniaturas aberto por padrão em telas largas
  useEffect(() => {
    if (window.matchMedia("(min-width: 1024px)").matches && numPages > 1) {
      setPanel("pages");
    }
    const saved = Number(localStorage.getItem(savedPageKey(documentId)));
    if (saved > 1 && saved <= numPages) setResume(saved);
  }, [documentId, numPages]);

  useEffect(() => {
    setPageInput(String(page));
    if (page > 1) localStorage.setItem(savedPageKey(documentId), String(page));
  }, [page, documentId]);

  const goTo = useCallback(
    (target: number, smooth = true) => {
      const element = scrollRef.current;
      const clamped = Math.min(numPages, Math.max(1, target));
      const pageBox = element?.querySelector<HTMLElement>(`[data-page="${clamped}"]`);
      if (!element || !pageBox) return;
      element.scrollTo({
        top: pageBox.offsetTop - 16,
        behavior: smooth ? "smooth" : "auto",
      });
      setPage(clamped);
    },
    [numPages],
  );

  // página atual = a que ocupa o terço de cima da área visível
  useEffect(() => {
    const element = scrollRef.current;
    if (!element) return;
    let frame = 0;
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const mark = element.scrollTop + element.clientHeight * 0.33;
        let current = 1;
        element.querySelectorAll<HTMLElement>("[data-page]").forEach((box) => {
          if (box.offsetTop <= mark) current = Number(box.dataset.page);
        });
        setPage(current);
      });
    };
    element.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      element.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  // ao mudar o zoom, mantém a mesma página no topo
  const keepPage = useRef(page);
  keepPage.current = page;
  useEffect(() => {
    const target = keepPage.current;
    requestAnimationFrame(() => goTo(target, false));
  }, [zoom, goTo]);

  function changeZoom(direction: 1 | -1) {
    setZoom((current) => {
      const index = ZOOMS.findIndex((value) => value >= current - 0.001);
      const next = ZOOMS[Math.min(ZOOMS.length - 1, Math.max(0, index + direction))];
      return next ?? current;
    });
  }

  function handleKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    const target = event.target as HTMLElement;
    if (target.closest("input, textarea")) return;
    if (event.key === "ArrowRight" || event.key === "PageDown" || event.key === "j") {
      event.preventDefault();
      goTo(page + 1);
    } else if (event.key === "ArrowLeft" || event.key === "PageUp" || event.key === "k") {
      event.preventDefault();
      goTo(page - 1);
    } else if (event.key === "Home") {
      event.preventDefault();
      goTo(1);
    } else if (event.key === "End") {
      event.preventDefault();
      goTo(numPages);
    } else if (event.key === "+" || event.key === "=") {
      event.preventDefault();
      changeZoom(1);
    } else if (event.key === "-") {
      event.preventDefault();
      changeZoom(-1);
    } else if (event.key === "0") {
      event.preventDefault();
      setZoom(1);
    }
  }

  async function runSearch(event: FormEvent) {
    event.preventDefault();
    const needle = normalizeText(query.trim());
    setActiveQuery(query.trim());
    setPanel("search");
    if (needle.length < 2) {
      setHits(null);
      return;
    }
    setSearching(true);
    const found: SearchHit[] = [];
    for (let number = 1; number <= numPages; number += 1) {
      let text = textCache.current.get(number);
      if (text === undefined) {
        const pdfPage = await pdf.getPage(number);
        const content = await pdfPage.getTextContent();
        text = content.items
          .map((item) => ("str" in item ? item.str : ""))
          .join(" ")
          .replace(/\s+/g, " ");
        textCache.current.set(number, text);
      }
      const at = normalizeText(text).indexOf(needle);
      if (at >= 0) {
        const start = Math.max(0, at - 40);
        found.push({
          page: number,
          snippet: `${start > 0 ? "…" : ""}${text.slice(start, at + needle.length + 60)}…`,
        });
      }
    }
    setHits(found);
    setSearching(false);
  }

  const progress = numPages > 1 ? (page - 1) / (numPages - 1) : 1;
  const pages = Array.from({ length: numPages }, (_, index) => index + 1);

  return (
    <div className="flex h-full min-h-0 flex-col" onKeyDown={handleKeyDown}>
      {/* barra de ferramentas */}
      <div className="flex flex-wrap items-center gap-1.5 border-b border-ink-200 bg-surface px-2 py-2 sm:gap-2 sm:px-3">
        <ToolButton
          label="Páginas"
          active={panel === "pages"}
          onClick={() => setPanel(panel === "pages" ? "none" : "pages")}
        >
          <svg viewBox="0 0 20 20" className="size-4" fill="none" stroke="currentColor" strokeWidth="1.6">
            <rect x="3" y="3" width="5.5" height="6" rx="1" />
            <rect x="11.5" y="3" width="5.5" height="6" rx="1" />
            <rect x="3" y="11" width="5.5" height="6" rx="1" />
            <rect x="11.5" y="11" width="5.5" height="6" rx="1" />
          </svg>
        </ToolButton>

        <div className="flex items-center gap-1">
          <ToolButton label="Página anterior" onClick={() => goTo(page - 1)} disabled={page <= 1}>
            <span aria-hidden>‹</span>
          </ToolButton>
          <form
            onSubmit={(event) => {
              event.preventDefault();
              goTo(Number(pageInput) || page);
            }}
            className="flex items-center gap-1 text-xs text-ink-500"
          >
            <input
              aria-label="Ir para a página"
              inputMode="numeric"
              value={pageInput}
              onChange={(event) => setPageInput(event.target.value.replace(/\D/g, "").slice(0, 4))}
              onBlur={() => setPageInput(String(page))}
              className="h-8 w-11 rounded-lg border border-ink-200 bg-surface text-center text-sm text-ink-900 tabular-nums"
            />
            <span className="tabular-nums">/ {numPages}</span>
          </form>
          <ToolButton label="Próxima página" onClick={() => goTo(page + 1)} disabled={page >= numPages}>
            <span aria-hidden>›</span>
          </ToolButton>
        </div>

        <div className="flex items-center gap-1">
          <ToolButton label="Diminuir zoom" onClick={() => changeZoom(-1)} disabled={zoom <= ZOOMS[0]!}>
            <span aria-hidden>−</span>
          </ToolButton>
          <button
            type="button"
            onClick={() => setZoom(1)}
            title="Ajustar à largura (0)"
            className="h-8 min-w-14 rounded-lg px-2 text-xs font-medium text-ink-600 tabular-nums hover:bg-ink-100"
          >
            {Math.round(zoom * 100)}%
          </button>
          <ToolButton label="Aumentar zoom" onClick={() => changeZoom(1)} disabled={zoom >= ZOOMS[ZOOMS.length - 1]!}>
            <span aria-hidden>+</span>
          </ToolButton>
        </div>

        <form onSubmit={runSearch} className="ml-auto flex min-w-0 flex-1 items-center sm:max-w-64">
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Buscar no PDF"
            aria-label="Buscar no PDF"
            className="h-8 w-full min-w-0 rounded-lg border border-ink-200 bg-surface px-3 text-sm text-ink-900 placeholder:text-ink-400"
          />
        </form>
      </div>

      {/* progresso de leitura */}
      <div aria-hidden className="h-0.5 bg-ink-100">
        <div className="h-full bg-brand-500 transition-[width] duration-200" style={{ width: `${progress * 100}%` }} />
      </div>

      <div className="relative flex min-h-0 flex-1">
        {panel !== "none" ? (
          <aside
            className={cn(
              "z-20 flex w-44 shrink-0 flex-col border-r border-ink-200 bg-surface",
              "max-lg:absolute max-lg:inset-y-0 max-lg:left-0 max-lg:w-56 max-lg:shadow-xl",
            )}
          >
            <div className="flex items-center justify-between border-b border-ink-200 px-3 py-2 text-xs font-semibold text-ink-600">
              {panel === "pages" ? "Páginas" : "Resultados"}
              <button
                type="button"
                onClick={() => setPanel("none")}
                aria-label="Fechar painel"
                className="rounded px-1.5 text-ink-400 hover:bg-ink-100 hover:text-ink-700"
              >
                ✕
              </button>
            </div>
            <div className="min-h-0 flex-1 overflow-y-auto p-3">
              {panel === "pages" ? (
                <ol className="space-y-3">
                  {pages.map((number) => (
                    <li key={number}>
                      <button
                        type="button"
                        onClick={() => {
                          goTo(number);
                          if (!window.matchMedia("(min-width: 1024px)").matches) setPanel("none");
                        }}
                        aria-current={number === page ? "page" : undefined}
                        className={cn(
                          "block w-full rounded-md p-1.5 transition-colors",
                          number === page ? "bg-brand-50 ring-2 ring-brand-500" : "hover:bg-ink-100",
                        )}
                      >
                        <PageView
                          pdf={pdf}
                          pageNumber={number}
                          width={110}
                          aspect={aspect}
                          root={null}
                          query=""
                          withText={false}
                        />
                        <span className="mt-1 block text-center text-[11px] text-ink-500 tabular-nums">
                          {number}
                        </span>
                      </button>
                    </li>
                  ))}
                </ol>
              ) : searching ? (
                <p className="text-xs text-ink-500">Procurando…</p>
              ) : hits === null ? (
                <p className="text-xs text-ink-500">Digite ao menos 2 letras.</p>
              ) : hits.length === 0 ? (
                <p className="text-xs text-ink-500">
                  Nada encontrado para “{activeQuery}”. PDFs escaneados (foto da
                  prova) não têm texto pesquisável.
                </p>
              ) : (
                <ul className="space-y-2">
                  <li className="text-[11px] text-ink-400">
                    {hits.length} {hits.length === 1 ? "página" : "páginas"}
                  </li>
                  {hits.map((hit) => (
                    <li key={hit.page}>
                      <button
                        type="button"
                        onClick={() => {
                          goTo(hit.page);
                          if (!window.matchMedia("(min-width: 1024px)").matches) setPanel("none");
                        }}
                        className="block w-full rounded-md p-2 text-left text-xs hover:bg-ink-100"
                      >
                        <span className="font-semibold text-ink-800">Página {hit.page}</span>
                        <span className="mt-0.5 line-clamp-3 block text-ink-500">{hit.snippet}</span>
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </aside>
        ) : null}

        <div
          ref={scrollRef}
          tabIndex={0}
          aria-label="Páginas do PDF"
          className="min-h-0 flex-1 overflow-auto bg-ink-100 px-4 py-4 outline-none"
        >
          {resume ? (
            <div className="sticky top-0 z-10 mx-auto mb-3 flex max-w-md items-center justify-between gap-3 rounded-xl bg-ink-900 px-4 py-2.5 text-sm text-surface shadow-lg">
              <span>Você parou na página {resume}.</span>
              <span className="flex gap-2">
                <button
                  type="button"
                  onClick={() => {
                    goTo(resume);
                    setResume(null);
                  }}
                  className="rounded-lg bg-surface px-2.5 py-1 text-xs font-semibold text-ink-900"
                >
                  Continuar
                </button>
                <button
                  type="button"
                  onClick={() => setResume(null)}
                  className="rounded-lg px-2 py-1 text-xs text-surface/70 hover:text-surface"
                >
                  Do início
                </button>
              </span>
            </div>
          ) : null}

          {fitWidth > 0 ? (
            <div className="flex w-max min-w-full flex-col items-center gap-4">
              {pages.map((number) => (
                <PageView
                  key={number}
                  pdf={pdf}
                  pageNumber={number}
                  width={width}
                  aspect={aspect}
                  root={scroller}
                  query={activeQuery}
                  withText
                />
              ))}
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
}

export function ToolButton({
  label,
  onClick,
  disabled,
  active,
  children,
}: {
  label: string;
  onClick: () => void;
  disabled?: boolean;
  active?: boolean;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      title={label}
      aria-label={label}
      aria-pressed={active}
      onClick={onClick}
      disabled={disabled}
      className={cn(
        "grid size-8 place-items-center rounded-lg text-lg leading-none text-ink-700 transition-colors hover:bg-ink-100 disabled:opacity-35 disabled:hover:bg-transparent",
        active && "bg-ink-100 text-ink-900",
      )}
    >
      {children}
    </button>
  );
}
