"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useLayoutEffect,
  useMemo,
  useReducer,
  useRef,
  useState,
  type PointerEvent,
} from "react";

import { cn } from "@/lib/utils";

/**
 * Anotações à mão (caneta e marca-texto) sobre as páginas do PDF.
 *
 * Os pontos ficam normalizados (0–1) em relação à página, então o desenho
 * acompanha zoom, modo Leitura e modo Livro. Ficam salvos no próprio
 * navegador, por documento.
 */

export type InkTool = "cursor" | "pen" | "highlighter" | "eraser";

export type Stroke = {
  /** p = caneta, h = marca-texto */
  t: "p" | "h";
  /** cor */
  c: string;
  /** espessura em fração da largura da página */
  w: number;
  /** pontos achatados: x0, y0, x1, y1… (0–1) */
  p: number[];
};

type Pages = Record<number, Stroke[]>;

type Change =
  | { kind: "add"; page: number; stroke: Stroke }
  | { kind: "remove"; page: number; strokes: Stroke[] }
  | { kind: "clear"; pages: Pages };

export const PEN_COLORS = ["#1f2937", "#2563eb", "#dc2626", "#16a34a"] as const;
export const HIGHLIGHT_COLORS = ["#facc15", "#4ade80", "#f472b6", "#60a5fa"] as const;

const PEN_WIDTH = 0.0032;
const HIGHLIGHT_WIDTH = 0.024;
const ERASER_RADIUS_PX = 12;

type InkValue = {
  tool: InkTool;
  setTool: (tool: InkTool) => void;
  penColor: string;
  setPenColor: (color: string) => void;
  highlightColor: string;
  setHighlightColor: (color: string) => void;
  pages: Pages;
  add: (page: number, stroke: Stroke) => void;
  remove: (page: number, strokes: Stroke[]) => void;
  undo: () => void;
  canUndo: boolean;
  clearAll: () => void;
  total: number;
};

const InkContext = createContext<InkValue | null>(null);

type InkState = { pages: Pages; history: Change[] };
type InkAction =
  | { type: "load"; pages: Pages }
  | { type: "add"; page: number; stroke: Stroke }
  | { type: "remove"; page: number; strokes: Stroke[] }
  | { type: "undo" }
  | { type: "clear" };

const HISTORY_LIMIT = 100;

function inkReducer(state: InkState, action: InkAction): InkState {
  const { pages, history } = state;
  const push = (change: Change) => [...history.slice(-(HISTORY_LIMIT - 1)), change];
  switch (action.type) {
    case "load":
      return { pages: action.pages, history: [] };
    case "add":
      return {
        pages: { ...pages, [action.page]: [...(pages[action.page] ?? []), action.stroke] },
        history: push({ kind: "add", page: action.page, stroke: action.stroke }),
      };
    case "remove":
      return {
        pages: {
          ...pages,
          [action.page]: (pages[action.page] ?? []).filter((stroke) => !action.strokes.includes(stroke)),
        },
        history: push({ kind: "remove", page: action.page, strokes: action.strokes }),
      };
    case "clear":
      return { pages: {}, history: push({ kind: "clear", pages }) };
    case "undo": {
      const last = history[history.length - 1];
      if (!last) return state;
      const rest = history.slice(0, -1);
      if (last.kind === "add") {
        return {
          pages: {
            ...pages,
            [last.page]: (pages[last.page] ?? []).filter((stroke) => stroke !== last.stroke),
          },
          history: rest,
        };
      }
      if (last.kind === "remove") {
        return { pages: { ...pages, [last.page]: [...(pages[last.page] ?? []), ...last.strokes] }, history: rest };
      }
      return { pages: last.pages, history: rest };
    }
  }
}

function inkKey(documentId: string) {
  return `fokar:pdf:${documentId}:ink`;
}

function readSaved(documentId: string): Pages {
  try {
    const raw = localStorage.getItem(inkKey(documentId));
    const parsed: unknown = raw ? JSON.parse(raw) : {};
    return parsed && typeof parsed === "object" ? (parsed as Pages) : {};
  } catch {
    return {};
  }
}

export function InkProvider({
  documentId,
  children,
}: {
  documentId: string;
  children: React.ReactNode;
}) {
  const [tool, setTool] = useState<InkTool>("cursor");
  const [penColor, setPenColor] = useState<string>(PEN_COLORS[0]);
  const [highlightColor, setHighlightColor] = useState<string>(HIGHLIGHT_COLORS[0]);
  const [{ pages, history }, dispatch] = useReducer(inkReducer, { pages: {}, history: [] });
  const loaded = useRef(false);

  useEffect(() => {
    dispatch({ type: "load", pages: readSaved(documentId) });
    loaded.current = true;
  }, [documentId]);

  // salva com um pequeno atraso para não gravar a cada traço
  useEffect(() => {
    if (!loaded.current) return;
    const timer = window.setTimeout(() => {
      try {
        const clean = Object.fromEntries(
          Object.entries(pages).filter(([, strokes]) => strokes.length > 0),
        );
        if (Object.keys(clean).length === 0) localStorage.removeItem(inkKey(documentId));
        else localStorage.setItem(inkKey(documentId), JSON.stringify(clean));
      } catch {
        // armazenamento cheio ou bloqueado: as anotações ficam só nesta visita
      }
    }, 300);
    return () => window.clearTimeout(timer);
  }, [pages, documentId]);

  // Esc volta para o cursor
  useEffect(() => {
    if (tool === "cursor") return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setTool("cursor");
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [tool]);

  const add = useCallback((page: number, stroke: Stroke) => dispatch({ type: "add", page, stroke }), []);
  const remove = useCallback(
    (page: number, strokes: Stroke[]) => {
      if (strokes.length > 0) dispatch({ type: "remove", page, strokes });
    },
    [],
  );
  const undo = useCallback(() => dispatch({ type: "undo" }), []);
  const clearAll = useCallback(() => dispatch({ type: "clear" }), []);

  const total = useMemo(
    () => Object.values(pages).reduce((sum, strokes) => sum + strokes.length, 0),
    [pages],
  );

  const value = useMemo<InkValue>(
    () => ({
      tool,
      setTool,
      penColor,
      setPenColor,
      highlightColor,
      setHighlightColor,
      pages,
      add,
      remove,
      undo,
      canUndo: history.length > 0,
      clearAll,
      total,
    }),
    [tool, penColor, highlightColor, pages, add, remove, undo, history.length, clearAll, total],
  );

  return <InkContext.Provider value={value}>{children}</InkContext.Provider>;
}

export function useInk(): InkValue {
  const value = useContext(InkContext);
  if (!value) throw new Error("useInk precisa de <InkProvider>");
  return value;
}

/** Caminho suavizado (curvas pelos pontos médios) em px. */
function pathOf(points: number[], width: number, height: number): string {
  if (points.length < 2) return "";
  const x = (index: number) => points[index * 2]! * width;
  const y = (index: number) => points[index * 2 + 1]! * height;
  const count = points.length / 2;
  if (count === 1) return `M${x(0)},${y(0)} L${x(0) + 0.01},${y(0)}`;
  let d = `M${x(0)},${y(0)}`;
  for (let index = 1; index < count - 1; index += 1) {
    const mx = (x(index) + x(index + 1)) / 2;
    const my = (y(index) + y(index + 1)) / 2;
    d += ` Q${x(index)},${y(index)} ${mx},${my}`;
  }
  d += ` L${x(count - 1)},${y(count - 1)}`;
  return d;
}

function StrokePath({ stroke, width, height }: { stroke: Stroke; width: number; height: number }) {
  const highlight = stroke.t === "h";
  return (
    <path
      d={pathOf(stroke.p, width, height)}
      fill="none"
      stroke={stroke.c}
      strokeWidth={Math.max(1, stroke.w * width)}
      strokeLinecap={highlight ? "square" : "round"}
      strokeLinejoin="round"
      strokeOpacity={highlight ? 0.38 : 1}
    />
  );
}

/**
 * Camada de desenho de uma página. Fica por cima da imagem e, quando uma
 * ferramenta de escrita está ativa, captura o toque/mouse.
 */
export function InkLayer({ page, interactive = true }: { page: number; interactive?: boolean }) {
  const { tool, penColor, highlightColor, pages, add, remove } = useInk();
  const svgRef = useRef<SVGSVGElement>(null);
  const [box, setBox] = useState({ width: 0, height: 0 });
  const [live, setLive] = useState<Stroke | null>(null);
  const drawing = useRef<Stroke | null>(null);
  const strokes = pages[page];

  useLayoutEffect(() => {
    const element = svgRef.current;
    if (!element) return;
    const update = () => setBox({ width: element.clientWidth, height: element.clientHeight });
    update();
    const observer = new ResizeObserver(update);
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  const active = interactive && tool !== "cursor";

  function pointOf(event: { clientX: number; clientY: number }) {
    const rect = svgRef.current!.getBoundingClientRect();
    return [
      Math.round(((event.clientX - rect.left) / rect.width) * 10000) / 10000,
      Math.round(((event.clientY - rect.top) / rect.height) * 10000) / 10000,
    ] as const;
  }

  function eraseAt(event: { clientX: number; clientY: number }) {
    if (!strokes?.length) return;
    const rect = svgRef.current!.getBoundingClientRect();
    const px = event.clientX - rect.left;
    const py = event.clientY - rect.top;
    const hit = strokes.filter((stroke) => {
      const reach = ERASER_RADIUS_PX + (stroke.w * rect.width) / 2;
      for (let index = 0; index < stroke.p.length; index += 2) {
        const dx = stroke.p[index]! * rect.width - px;
        const dy = stroke.p[index + 1]! * rect.height - py;
        if (dx * dx + dy * dy <= reach * reach) return true;
      }
      return false;
    });
    remove(page, hit);
  }

  function onPointerDown(event: PointerEvent<SVGSVGElement>) {
    if (!active || event.button > 0) return;
    event.stopPropagation();
    event.preventDefault();
    event.currentTarget.setPointerCapture(event.pointerId);
    if (tool === "eraser") {
      drawing.current = { t: "p", c: "", w: 0, p: [] };
      eraseAt(event);
      return;
    }
    const [x, y] = pointOf(event);
    const stroke: Stroke =
      tool === "highlighter"
        ? { t: "h", c: highlightColor, w: HIGHLIGHT_WIDTH, p: [x, y] }
        : { t: "p", c: penColor, w: PEN_WIDTH, p: [x, y] };
    drawing.current = stroke;
    setLive(stroke);
  }

  function onPointerMove(event: PointerEvent<SVGSVGElement>) {
    const stroke = drawing.current;
    if (!active || !stroke) return;
    event.stopPropagation();
    if (tool === "eraser") {
      eraseAt(event);
      return;
    }
    const events = event.nativeEvent.getCoalescedEvents?.() ?? [event.nativeEvent];
    const next = [...stroke.p];
    for (const item of events.length ? events : [event.nativeEvent]) {
      const [x, y] = pointOf(item);
      const lx = next[next.length - 2]!;
      const ly = next[next.length - 1]!;
      // ignora movimentos minúsculos (deixa o traço leve)
      if (Math.abs(x - lx) + Math.abs(y - ly) < 0.0015) continue;
      next.push(x, y);
    }
    const updated = { ...stroke, p: next };
    drawing.current = updated;
    setLive(updated);
  }

  function onPointerUp(event: PointerEvent<SVGSVGElement>) {
    const stroke = drawing.current;
    drawing.current = null;
    if (!stroke) return;
    event.stopPropagation();
    setLive(null);
    if (stroke.c) add(page, stroke);
  }

  return (
    <svg
      ref={svgRef}
      aria-hidden
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerCancel={onPointerUp}
      className={cn(
        "absolute inset-0 z-[2] h-full w-full",
        active ? "pointer-events-auto touch-none" : "pointer-events-none",
        active && (tool === "eraser" ? "cursor-cell" : "cursor-crosshair"),
      )}
    >
      {box.width > 0 ? (
        <>
          <g style={{ mixBlendMode: "multiply" }}>
            {strokes
              ?.filter((stroke) => stroke.t === "h")
              .map((stroke, index) => (
                <StrokePath key={`h${index}`} stroke={stroke} width={box.width} height={box.height} />
              ))}
            {live?.t === "h" ? <StrokePath stroke={live} width={box.width} height={box.height} /> : null}
          </g>
          {strokes
            ?.filter((stroke) => stroke.t === "p")
            .map((stroke, index) => (
              <StrokePath key={`p${index}`} stroke={stroke} width={box.width} height={box.height} />
            ))}
          {live?.t === "p" ? <StrokePath stroke={live} width={box.width} height={box.height} /> : null}
        </>
      ) : null}
    </svg>
  );
}

function Swatch({
  color,
  selected,
  onClick,
  label,
}: {
  color: string;
  selected: boolean;
  onClick: () => void;
  label: string;
}) {
  return (
    <button
      type="button"
      aria-label={label}
      aria-pressed={selected}
      onClick={onClick}
      className={cn(
        "size-5 shrink-0 rounded-full ring-offset-2 ring-offset-surface transition",
        selected ? "ring-2 ring-ink-700" : "ring-1 ring-black/15 hover:scale-110",
      )}
      style={{ backgroundColor: color }}
    />
  );
}

const COLOR_NAMES: Record<string, string> = {
  "#1f2937": "preto",
  "#2563eb": "azul",
  "#dc2626": "vermelho",
  "#16a34a": "verde",
  "#facc15": "amarelo",
  "#4ade80": "verde",
  "#f472b6": "rosa",
  "#60a5fa": "azul",
};

/** Ferramentas de escrita: cursor, caneta, marca-texto, borracha, cores e desfazer. */
export function InkToolbar() {
  const {
    tool,
    setTool,
    penColor,
    setPenColor,
    highlightColor,
    setHighlightColor,
    undo,
    canUndo,
    clearAll,
    total,
  } = useInk();

  const tools: { value: InkTool; label: string; icon: React.ReactNode }[] = [
    {
      value: "cursor",
      label: "Selecionar e rolar",
      icon: (
        <path d="M5 3l10 6.5-4.5 1 2.6 5.2-1.9.9-2.6-5.2L5 15z" fill="currentColor" stroke="none" />
      ),
    },
    {
      value: "pen",
      label: "Caneta",
      icon: (
        <>
          <path d="M13.5 3.5l3 3L7 16H4v-3z" />
          <path d="M11.5 5.5l3 3" />
        </>
      ),
    },
    {
      value: "highlighter",
      label: "Marca-texto",
      icon: (
        <>
          <path d="M12 3l5 5-6.5 6.5h-3L5 12V9z" />
          <path d="M5 12l-2 4h5" />
          <path d="M3 18h14" strokeWidth="2.6" stroke={highlightColor} strokeOpacity=".8" />
        </>
      ),
    },
    {
      value: "eraser",
      label: "Borracha",
      icon: (
        <>
          <path d="M11 4l6 6-7 7H6l-3-3z" />
          <path d="M7 8l6 6" />
          <path d="M10 17h7" />
        </>
      ),
    },
  ];

  const colors = tool === "pen" ? PEN_COLORS : tool === "highlighter" ? HIGHLIGHT_COLORS : null;
  const current = tool === "pen" ? penColor : highlightColor;
  const choose = tool === "pen" ? setPenColor : setHighlightColor;

  return (
    <div className="flex items-center gap-1">
      <div role="toolbar" aria-label="Ferramentas de escrita" className="flex items-center rounded-lg bg-ink-100 p-0.5">
        {tools.map((item) => (
          <button
            key={item.value}
            type="button"
            title={item.label}
            aria-label={item.label}
            aria-pressed={tool === item.value}
            onClick={() => setTool(item.value)}
            className={cn(
              "grid size-7 place-items-center rounded-md transition-colors",
              tool === item.value ? "bg-surface text-ink-900 shadow-sm" : "text-ink-500 hover:text-ink-800",
            )}
          >
            <svg
              viewBox="0 0 20 20"
              className="size-4"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              {item.icon}
            </svg>
          </button>
        ))}
      </div>

      {colors ? (
        <div className="flex items-center gap-1.5 px-1.5">
          {colors.map((color) => (
            <Swatch
              key={color}
              color={color}
              selected={current === color}
              onClick={() => choose(color)}
              label={`Cor ${COLOR_NAMES[color] ?? color}`}
            />
          ))}
        </div>
      ) : null}

      <button
        type="button"
        title="Desfazer (Ctrl+Z)"
        aria-label="Desfazer"
        onClick={undo}
        disabled={!canUndo}
        className="grid size-7 place-items-center rounded-md text-ink-600 hover:bg-ink-100 disabled:opacity-35 disabled:hover:bg-transparent"
      >
        <svg viewBox="0 0 20 20" className="size-4" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
          <path d="M7 5L3.5 8.5 7 12" />
          <path d="M4 8.5h7.5a4.5 4.5 0 010 9H9" />
        </svg>
      </button>
      {total > 0 && tool !== "cursor" ? (
        <button
          type="button"
          onClick={() => {
            if (window.confirm("Apagar todas as anotações deste material?")) clearAll();
          }}
          className="rounded-md px-1.5 py-1 text-[11px] font-medium text-ink-500 hover:bg-ink-100 hover:text-ink-800"
        >
          Limpar
        </button>
      ) : null}
    </div>
  );
}

/** Ctrl/⌘+Z desfaz o último traço. */
export function useInkUndoShortcut() {
  const { undo } = useInk();
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if ((event.target as HTMLElement | null)?.closest("input, textarea")) return;
      if ((event.ctrlKey || event.metaKey) && !event.shiftKey && event.key.toLowerCase() === "z") {
        event.preventDefault();
        undo();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [undo]);
}
