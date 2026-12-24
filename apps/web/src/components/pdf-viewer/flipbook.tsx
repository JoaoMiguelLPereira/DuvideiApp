"use client";

import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type KeyboardEvent,
  type PointerEvent,
} from "react";
import type { PDFDocumentProxy } from "pdfjs-dist";

import { cn } from "@/lib/utils";

import { InkLayer } from "./ink";
import { drawPage } from "./pdf";
import { ToolButton } from "./reader";

const FLIP_MS = 700;
const ZOOMS = [1, 1.25, 1.5, 2, 2.5, 3];
const MAX_RENDER_W = 2000;

type Flip = { dir: 1 | -1; to: number };

/** Páginas de cada "vista": capa sozinha à direita, depois pares 2–3, 4–5… */
function viewPages(view: number, twoUp: boolean, numPages: number): [number | null, number | null] {
  const valid = (page: number) => (page >= 1 && page <= numPages ? page : null);
  if (!twoUp) return [null, valid(view + 1)];
  if (view === 0) return [null, 1];
  return [valid(view * 2), valid(view * 2 + 1)];
}

function viewCount(twoUp: boolean, numPages: number) {
  return twoUp ? Math.floor(numPages / 2) + 1 : numPages;
}

function viewOfPage(page: number, twoUp: boolean) {
  return twoUp ? Math.floor(page / 2) : page - 1;
}

/** Imagem da página com textura de papel por cima. */
function PaperPage({
  src,
  side,
  number,
  interactive = true,
}: {
  src: string | undefined;
  side: "left" | "right";
  number: number | null;
  interactive?: boolean;
}) {
  return (
    <div className="absolute inset-0 overflow-hidden bg-[#f4ecda]">
      {src ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={src} alt={number ? `Página ${number}` : ""} draggable={false} className="h-full w-full select-none" />
      ) : number ? (
        <div className="grid h-full place-items-center text-xs text-[#a8987a]">{number}</div>
      ) : null}
      {/* tom de papel antigo e sombra da encadernação */}
      <div aria-hidden className="pointer-events-none absolute inset-0 bg-[#f3e4c4] mix-blend-multiply" />
      <div
        aria-hidden
        className={cn(
          "pointer-events-none absolute inset-y-0 w-[14%]",
          side === "left"
            ? "right-0 bg-gradient-to-l from-black/30 via-black/8 to-transparent"
            : "left-0 bg-gradient-to-r from-black/30 via-black/8 to-transparent",
        )}
      />
      {number ? <InkLayer page={number} interactive={interactive} /> : null}
    </div>
  );
}

/** Modo Livro: o PDF como um livro aberto, virando as páginas. */
export function Flipbook({
  pdf,
  aspect,
  startPage,
  onPageChange,
}: {
  pdf: PDFDocumentProxy;
  aspect: number;
  startPage: number;
  onPageChange: (page: number) => void;
}) {
  const numPages = pdf.numPages;
  const stageRef = useRef<HTMLDivElement>(null);
  const [size, setSize] = useState({ width: 0, height: 0 });
  const twoUp = size.width >= 700;

  const [view, setView] = useState(0);
  const [flip, setFlip] = useState<Flip | null>(null);
  const [images, setImages] = useState<Record<number, string>>({});
  const urls = useRef(new Map<string, string>());
  const swipe = useRef<{
    x: number;
    y: number;
    scrollLeft: number;
    scrollTop: number;
    atLeft: boolean;
    atRight: boolean;
    panning: boolean;
  } | null>(null);
  // depois de virar com zoom, volta ao começo (ou fim) da nova vista
  const turnedDir = useRef<1 | -1 | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const [zoom, setZoomState] = useState(1);
  const zoomed = zoom > 1;
  // ponto do livro que fica no centro da tela ao mudar o zoom
  const anchor = useRef<{ x: number; y: number } | null>(null);

  const setZoom = useCallback((next: number | ((current: number) => number)) => {
    const element = scrollRef.current;
    if (element && element.scrollWidth > 0) {
      anchor.current = {
        x: (element.scrollLeft + element.clientWidth / 2) / element.scrollWidth,
        y: (element.scrollTop + element.clientHeight / 2) / element.scrollHeight,
      };
    }
    setZoomState(next);
  }, []);

  const stepZoom = useCallback(
    (direction: 1 | -1) =>
      setZoom((current) => {
        const index = ZOOMS.findIndex((value) => value >= current - 0.001);
        return ZOOMS[Math.min(ZOOMS.length - 1, Math.max(0, index + direction))] ?? current;
      }),
    [setZoom],
  );

  useLayoutEffect(() => {
    const element = scrollRef.current;
    const point = anchor.current;
    anchor.current = null;
    if (!element || !point) return;
    element.scrollLeft = point.x * element.scrollWidth - element.clientWidth / 2;
    element.scrollTop = point.y * element.scrollHeight - element.clientHeight / 2;
  }, [zoom]);

  // Ctrl + roda do mouse (e pinça no touchpad) muda o zoom
  useEffect(() => {
    const element = scrollRef.current;
    if (!element) return;
    let accumulated = 0;
    const onWheel = (event: WheelEvent) => {
      if (!event.ctrlKey) return;
      event.preventDefault();
      accumulated += event.deltaY;
      if (Math.abs(accumulated) < 40) return;
      stepZoom(accumulated < 0 ? 1 : -1);
      accumulated = 0;
    };
    element.addEventListener("wheel", onWheel, { passive: false });
    return () => element.removeEventListener("wheel", onWheel);
  }, [stepZoom]);

  useLayoutEffect(() => {
    const element = stageRef.current;
    if (!element) return;
    const update = () => setSize({ width: element.clientWidth, height: element.clientHeight });
    update();
    const observer = new ResizeObserver(update);
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  // primeira medida: abre na página de partida; depois, ao trocar entre 1 e 2
  // páginas por vista, continua na mesma página
  const measured = size.width > 0;
  const lastTwoUp = useRef<boolean | null>(null);
  useEffect(() => {
    if (!measured) return;
    if (lastTwoUp.current === null) {
      lastTwoUp.current = twoUp;
      setView(viewOfPage(startPage, twoUp));
      return;
    }
    if (lastTwoUp.current === twoUp) return;
    const [left, right] = viewPages(view, lastTwoUp.current, numPages);
    lastTwoUp.current = twoUp;
    setView(viewOfPage(left ?? right ?? 1, twoUp));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [twoUp, measured]);

  const total = viewCount(twoUp, numPages);
  const [left, right] = viewPages(view, twoUp, numPages);

  useEffect(() => {
    onPageChange(left ?? right ?? 1);
  }, [left, right, onPageChange]);

  // tamanho da página cabendo no palco (deixa margem para a capa dura)
  const perView = twoUp ? 2 : 1;
  const fitH = Math.max(
    0,
    Math.min(size.height - 40, (size.width - 40) / perView / aspect),
  );
  const pageH = fitH * zoom;
  const pageW = pageH * aspect;
  // desenha em "degraus" de largura para não refazer tudo a cada pixel
  const renderW = Math.min(MAX_RENDER_W, Math.ceil(pageW / 80) * 80);

  const ensure = useCallback(
    async (page: number | null) => {
      if (!page || renderW <= 0) return;
      const key = `${page}@${renderW}`;
      if (urls.current.has(key)) return;
      urls.current.set(key, "");
      try {
        const pdfPage = await pdf.getPage(page);
        const canvas = document.createElement("canvas");
        await drawPage(pdfPage, canvas, renderW).promise;
        const blob = await new Promise<Blob | null>((resolve) =>
          canvas.toBlob(resolve, "image/jpeg", 0.92),
        );
        canvas.width = 0;
        if (!blob) return;
        const url = URL.createObjectURL(blob);
        urls.current.set(key, url);
        setImages((current) => ({ ...current, [page]: url }));
      } catch {
        urls.current.delete(key);
      }
    },
    [pdf, renderW],
  );

  // páginas da vista atual e das vizinhas, para virar sem espera
  useEffect(() => {
    for (const offset of [0, 1, -1, 2]) {
      const target = view + offset;
      if (target < 0 || target >= total) continue;
      const [a, b] = viewPages(target, twoUp, numPages);
      void ensure(a);
      void ensure(b);
    }
  }, [view, total, twoUp, numPages, ensure]);

  // novas larguras: descarta imagens antigas
  useEffect(() => {
    setImages({});
    const map = urls.current;
    return () => {
      map.forEach((url) => url && URL.revokeObjectURL(url));
      map.clear();
    };
  }, [renderW]);

  const turn = useCallback(
    (dir: 1 | -1) => {
      if (flip) return;
      const to = view + dir;
      if (to < 0 || to >= total) return;
      turnedDir.current = dir;
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        setView(to);
        return;
      }
      setFlip({ dir, to });
    },
    [flip, view, total],
  );

  const jump = useCallback(
    (page: number) => {
      if (flip) return;
      setView(Math.min(total - 1, Math.max(0, viewOfPage(page, twoUp))));
    },
    [flip, total, twoUp],
  );

  function finishFlip() {
    if (!flip) return;
    setView(flip.to);
    setFlip(null);
  }

  // segurança: se a animação não disparar o fim (aba em segundo plano)
  useEffect(() => {
    if (!flip) return;
    const timer = window.setTimeout(() => {
      setView(flip.to);
      setFlip(null);
    }, FLIP_MS + 250);
    return () => window.clearTimeout(timer);
  }, [flip]);

  function handleKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    if ((event.target as HTMLElement).closest("input")) return;
    if (["ArrowRight", "PageDown", " "].includes(event.key)) {
      event.preventDefault();
      turn(1);
    } else if (["ArrowLeft", "PageUp"].includes(event.key)) {
      event.preventDefault();
      turn(-1);
    } else if (event.key === "Home") {
      jump(1);
    } else if (event.key === "End") {
      jump(numPages);
    } else if (event.key === "+" || event.key === "=") {
      event.preventDefault();
      stepZoom(1);
    } else if (event.key === "-") {
      event.preventDefault();
      stepZoom(-1);
    } else if (event.key === "0") {
      event.preventDefault();
      setZoom(1);
    }
  }

  useLayoutEffect(() => {
    const element = scrollRef.current;
    const dir = turnedDir.current;
    turnedDir.current = null;
    if (!element || !dir || !zoomed) return;
    element.scrollTop = 0;
    element.scrollLeft = dir === 1 ? 0 : element.scrollWidth;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [view]);

  // Toque/clique parado vira pelo lado tocado; deslizar vira a página. Com
  // zoom, arrastar move o livro, e deslizar só vira quando ele já está
  // encostado na borda daquele lado.
  function onPointerDown(event: PointerEvent<HTMLDivElement>) {
    if (event.button > 0) return;
    const element = event.currentTarget;
    const maxLeft = element.scrollWidth - element.clientWidth;
    swipe.current = {
      x: event.clientX,
      y: event.clientY,
      scrollLeft: element.scrollLeft,
      scrollTop: element.scrollTop,
      atLeft: element.scrollLeft <= 1,
      atRight: element.scrollLeft >= maxLeft - 1,
      panning: false,
    };
    if (zoomed) element.setPointerCapture(event.pointerId);
  }

  function onPointerMove(event: PointerEvent<HTMLDivElement>) {
    const start = swipe.current;
    if (!start || !zoomed) return;
    const dx = event.clientX - start.x;
    const dy = event.clientY - start.y;
    if (!start.panning && Math.abs(dx) + Math.abs(dy) < 8) return;
    start.panning = true;
    event.currentTarget.scrollLeft = start.scrollLeft - dx;
    event.currentTarget.scrollTop = start.scrollTop - dy;
  }

  function onPointerUp(event: PointerEvent<HTMLDivElement>) {
    const start = swipe.current;
    swipe.current = null;
    if (!start) return;
    const dx = event.clientX - start.x;
    const dy = event.clientY - start.y;
    if (Math.abs(dx) < 8 && Math.abs(dy) < 8) {
      // toque: metade esquerda da área visível volta, metade direita avança
      const box = event.currentTarget.getBoundingClientRect();
      turn(event.clientX - box.left < box.width / 2 ? -1 : 1);
      return;
    }
    if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy) * 1.5) {
      const dir = dx < 0 ? 1 : -1;
      if (!zoomed || (dir === 1 ? start.atRight : start.atLeft)) turn(dir);
    }
  }

  // o que fica embaixo enquanto a folha vira
  const [nextLeft, nextRight] = flip ? viewPages(flip.to, twoUp, numPages) : [left, right];
  const baseLeft = flip ? (flip.dir === 1 ? left : nextLeft) : left;
  const baseRight = flip ? (flip.dir === 1 ? nextRight : right) : right;

  // a folha que vira: frente e verso
  let leaf: { side: "left" | "right"; front: number | null; back: number | null } | null = null;
  if (flip && twoUp) {
    leaf =
      flip.dir === 1
        ? { side: "right", front: right, back: nextLeft }
        : { side: "left", front: left, back: nextRight };
  } else if (flip) {
    leaf =
      flip.dir === 1
        ? { side: "right", front: right, back: null }
        : { side: "right", front: nextRight, back: null };
  }

  const label =
    left && right ? `Páginas ${left}–${right}` : `Página ${left ?? right ?? 1}`;

  const boardW = pageW * perView;

  return (
    <div className="flex h-full min-h-0 flex-col" onKeyDown={handleKeyDown}>
      <div
        ref={stageRef}
        tabIndex={0}
        aria-label={`Livro: ${label} de ${numPages}. Use as setas para virar as páginas.`}
        className="relative min-h-0 flex-1 overflow-hidden outline-none select-none"
        style={{
          background:
            "radial-gradient(ellipse at 50% 35%, #6b4f33 0%, #3b2a1c 45%, #1a120b 100%)",
        }}
      >
        <div
          ref={scrollRef}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUp}
          onPointerCancel={() => {
            swipe.current = null;
          }}
          className={cn(
            "absolute inset-0",
            zoomed
              ? "cursor-grab touch-none overflow-auto active:cursor-grabbing"
              : "touch-pan-y overflow-hidden",
          )}
        >
        <div
          className="relative"
          style={{
            width: Math.max(size.width, boardW + 80),
            height: Math.max(size.height, pageH + 60),
          }}
        >
        {pageW > 0 ? (
          <div
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
            style={{ width: boardW, height: pageH, perspective: pageW * 4 }}
          >
            {/* capa dura por trás das páginas */}
            {twoUp ? (
              <>
                {baseLeft || (flip?.dir === 1 && left === null) ? (
                  <div
                    aria-hidden
                    className="absolute -inset-y-3 -left-3 right-1/2 rounded-l-md bg-[#b8822e] shadow-[0_30px_60px_-20px_rgba(0,0,0,.8)]"
                    style={{ boxShadow: "inset 0 0 0 2px #8a5c1c, 0 30px 60px -20px rgba(0,0,0,.8)" }}
                  />
                ) : null}
                {baseRight ? (
                  <div
                    aria-hidden
                    className="absolute -inset-y-3 -right-3 left-1/2 rounded-r-md bg-[#b8822e]"
                    style={{ boxShadow: "inset 0 0 0 2px #8a5c1c, 0 30px 60px -20px rgba(0,0,0,.8)" }}
                  />
                ) : null}
              </>
            ) : (
              <div
                aria-hidden
                className="absolute -inset-3 rounded-md bg-[#b8822e]"
                style={{ boxShadow: "inset 0 0 0 2px #8a5c1c, 0 30px 60px -20px rgba(0,0,0,.8)" }}
              />
            )}

            {/* páginas paradas */}
            {twoUp ? (
              <div className="absolute inset-y-0 left-0 w-1/2">
                {baseLeft ? (
                  <>
                    {/* bordas das folhas já lidas */}
                    <div aria-hidden className="absolute inset-y-1 -left-1.5 w-1.5 rounded-l-sm bg-[repeating-linear-gradient(90deg,#e9dcc0_0_1px,#cdbb98_1px_2px)]" />
                    <PaperPage src={images[baseLeft]} side="left" number={baseLeft} />
                  </>
                ) : null}
              </div>
            ) : null}
            <div className={cn("absolute inset-y-0 right-0", twoUp ? "w-1/2" : "w-full")}>
              {baseRight ? (
                <>
                  <div aria-hidden className="absolute inset-y-1 -right-1.5 w-1.5 rounded-r-sm bg-[repeating-linear-gradient(90deg,#cdbb98_0_1px,#e9dcc0_1px_2px)]" />
                  <PaperPage src={images[baseRight]} side="right" number={baseRight} />
                </>
              ) : null}
            </div>

            {/* sombra do vinco no meio */}
            {twoUp && baseLeft && baseRight ? (
              <div aria-hidden className="pointer-events-none absolute inset-y-0 left-1/2 w-10 -translate-x-1/2 bg-[linear-gradient(90deg,transparent,rgba(0,0,0,.28)_45%,rgba(0,0,0,.38)_50%,rgba(0,0,0,.28)_55%,transparent)]" />
            ) : null}

            {/* folha virando */}
            {leaf && flip ? (
              <div
                className={cn(
                  "absolute inset-y-0 [transform-style:preserve-3d]",
                  twoUp ? "w-1/2" : "w-full",
                  leaf.side === "right" ? "right-0 origin-left" : "left-0 origin-right",
                  twoUp
                    ? flip.dir === 1
                      ? "animate-[fokar-flip-next_700ms_ease-in-out_forwards]"
                      : "animate-[fokar-flip-prev_700ms_ease-in-out_forwards]"
                    : flip.dir === 1
                      ? "animate-[fokar-flip-next_700ms_ease-in-out_forwards]"
                      : "animate-[fokar-flip-back-single_700ms_ease-in-out_forwards]",
                )}
                onAnimationEnd={finishFlip}
              >
                <div className="absolute inset-0 [backface-visibility:hidden]">
                  <PaperPage
                    src={leaf.front ? images[leaf.front] : undefined}
                    side={leaf.side}
                    number={leaf.front}
                    interactive={false}
                  />
                  <div aria-hidden className="pointer-events-none absolute inset-0 animate-[fokar-flip-shade_700ms_ease-in-out_forwards] bg-gradient-to-l from-black/0 to-black/40" />
                </div>
                <div className="absolute inset-0 [backface-visibility:hidden] [transform:rotateY(180deg)]">
                  <PaperPage
                    src={leaf.back ? images[leaf.back] : undefined}
                    side={leaf.side === "right" ? "left" : "right"}
                    number={leaf.back}
                    interactive={false}
                  />
                </div>
              </div>
            ) : null}
          </div>
        ) : null}

        </div>
        </div>

        {/* setas laterais (desktop) */}
        <button
          type="button"
          aria-label="Página anterior"
          onPointerUp={(event) => event.stopPropagation()}
          onPointerDown={(event) => event.stopPropagation()}
          onClick={() => turn(-1)}
          disabled={view === 0}
          className="absolute top-1/2 left-2 hidden size-11 -translate-y-1/2 place-items-center rounded-full bg-black/35 text-2xl text-white/90 backdrop-blur transition hover:bg-black/55 disabled:opacity-0 sm:grid"
        >
          ‹
        </button>
        <button
          type="button"
          aria-label="Próxima página"
          onPointerUp={(event) => event.stopPropagation()}
          onPointerDown={(event) => event.stopPropagation()}
          onClick={() => turn(1)}
          disabled={view >= total - 1}
          className="absolute top-1/2 right-2 hidden size-11 -translate-y-1/2 place-items-center rounded-full bg-black/35 text-2xl text-white/90 backdrop-blur transition hover:bg-black/55 disabled:opacity-0 sm:grid"
        >
          ›
        </button>
      </div>

      {/* rodapé: posição e salto rápido */}
      <div className="flex flex-wrap items-center gap-x-2 gap-y-1 border-t border-black/30 bg-[#1a120b] px-3 py-2 text-[#e9dcc0]">
        <ToolButton label="Página anterior" onClick={() => turn(-1)} disabled={view === 0}>
          <span aria-hidden className="text-[#e9dcc0]">‹</span>
        </ToolButton>
        <input
          type="range"
          min={0}
          max={Math.max(0, total - 1)}
          value={view}
          onChange={(event) => {
            if (!flip) setView(Number(event.target.value));
          }}
          aria-label="Ir para a página"
          className="min-w-0 flex-1 accent-[#d9b25f] max-sm:order-last max-sm:basis-full"
        />
        <span className="w-28 shrink-0 text-right text-xs tabular-nums max-sm:mr-auto max-sm:w-auto max-sm:text-left">
          {label} de {numPages}
        </span>
        <div className="flex shrink-0 items-center">
          <ToolButton label="Diminuir zoom (-)" onClick={() => stepZoom(-1)} disabled={zoom <= 1}>
            <span aria-hidden className="text-[#e9dcc0]">−</span>
          </ToolButton>
          <button
            type="button"
            onClick={() => setZoom(1)}
            title="Ajustar à tela (0)"
            className="h-8 min-w-12 rounded-lg px-1.5 text-xs font-medium tabular-nums text-[#e9dcc0] hover:bg-white/10"
          >
            {Math.round(zoom * 100)}%
          </button>
          <ToolButton label="Aumentar zoom (+)" onClick={() => stepZoom(1)} disabled={zoom >= ZOOMS[ZOOMS.length - 1]!}>
            <span aria-hidden className="text-[#e9dcc0]">+</span>
          </ToolButton>
        </div>
        <ToolButton label="Próxima página" onClick={() => turn(1)} disabled={view >= total - 1}>
          <span aria-hidden className="text-[#e9dcc0]">›</span>
        </ToolButton>
      </div>
    </div>
  );
}
