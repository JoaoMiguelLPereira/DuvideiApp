"use client";

import {
  useEffect,
  useId,
  useRef,
  useState,
  type CSSProperties,
  type PointerEvent,
} from "react";

/**
 * Neve de Natal que dá para mexer. Arrastar na neve faz uma bola crescer
 * embaixo do dedo/mouse; ao soltar, ela vai para o lugar do boneco e as bolas
 * empilhadas viram um boneco de neve com rosto. A 4ª bola é demais: o boneco
 * desmancha e dá para começar de novo.
 *
 * - `TimerSnowman`: em cima do anel do cronômetro (coordenadas do anel, 0–1000)
 * - `EdgeSnowman`: na borda de cima de um card (coordenadas em px)
 */

const round1 = (v: number) => Math.round(v * 10) / 10;

type Shape = {
  /** contorno do monte de neve (é nele que se arrasta) */
  snowPath: string;
  /** onde o boneco pisa */
  groundX: number;
  groundY: number;
  startR: number;
  minR: number;
  baseMaxR: number;
  /** quanto o raio cresce por unidade arrastada */
  grow: number;
  /** escala de traços, voo das bolas e poeira */
  k: number;
};

/* ---------- anel do cronômetro ---------- */

const RING_SIZE = 1000;
const RING_C = RING_SIZE / 2;
/** raio de dentro da neve: um pouco por dentro do trilho do anel */
const SNOW_INNER = 446;
const SNOW_DEPTH = 50;
const ARC_FROM = -130;
const ARC_TO = -50;

function ringOuterRadius(t: number) {
  const taper = Math.pow(Math.sin(Math.PI * t), 0.6);
  return SNOW_INNER + taper * (SNOW_DEPTH + 5 * Math.sin(t * Math.PI * 7));
}

const RING_SHAPE: Shape = (() => {
  const steps = 48;
  const pts: string[] = [];
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const a = ((ARC_FROM + (ARC_TO - ARC_FROM) * t) * Math.PI) / 180;
    const r = ringOuterRadius(t);
    pts.push(`${round1(RING_C + Math.cos(a) * r)} ${round1(RING_C + Math.sin(a) * r)}`);
  }
  const end = (ARC_TO * Math.PI) / 180;
  const start = (ARC_FROM * Math.PI) / 180;
  const at = (a: number) =>
    `${round1(RING_C + Math.cos(a) * SNOW_INNER)} ${round1(RING_C + Math.sin(a) * SNOW_INNER)}`;
  return {
    snowPath: `M${pts.join(" L")} L${at(end)} A${SNOW_INNER} ${SNOW_INNER} 0 0 0 ${at(start)} Z`,
    groundX: RING_C,
    groundY: RING_C - ringOuterRadius(0.5) + 6,
    startR: 8,
    minR: 14,
    baseMaxR: 46,
    grow: 0.06,
    k: 1,
  };
})();

/* ---------- borda de card ---------- */

const EDGE_INSET = 14;
const EDGE_TOP = 7;

/** topo ondulado da camada de neve na posição x (y negativo = acima da borda) */
function edgeTop(x: number) {
  return -EDGE_TOP + 1.6 * Math.sin(x / 23) + 1.1 * Math.sin(x / 9 + 1);
}

function edgeShape(width: number): Shape {
  const from = EDGE_INSET;
  const to = width - EDGE_INSET;
  const top: string[] = [];
  const bottom: string[] = [];
  for (let x = from; x <= to; x += 6) {
    // pontas afinando até a borda
    const fade = Math.min(1, (x - from) / 18, (to - x) / 18);
    top.push(`${round1(x)} ${round1(edgeTop(x) * fade)}`);
    // por baixo, a neve escorre um pouco por cima da borda do card
    const drip = 2.5 + 1.8 * Math.max(0, Math.sin(x / 17 + 2)) ** 3 * 2;
    bottom.unshift(`${round1(x)} ${round1(drip * fade)}`);
  }
  const groundX = Math.max(from + 30, width - 52);
  return {
    snowPath: `M${top.join(" L")} L${bottom.join(" L")} Z`,
    groundX,
    groundY: edgeTop(groundX) + 2,
    startR: 3,
    minR: 5,
    baseMaxR: 16,
    grow: 0.045,
    k: 0.35,
  };
}

/* ---------- comum ---------- */

/** cada bola nova pode ter no máximo esta fração da de baixo */
const SHRINK = 0.78;
const MAX_BALLS = 4;

type Ball = { id: number; r: number; fromX: number; fromY: number };
type Drag = { r: number; x: number; y: number; maxR: number };

/** Centro (y) de cada bola empilhada, de baixo para cima. */
function stackCenters(balls: Ball[], groundY: number): number[] {
  const ys: number[] = [];
  balls.forEach((ball, i) => {
    if (i === 0) ys.push(groundY - ball.r * 0.9);
    else ys.push(ys[i - 1] - balls[i - 1].r * 0.8 - ball.r * 0.8);
  });
  return ys;
}

/** Para onde cada bola voa quando o boneco desmancha (escala do anel). */
const SCATTER = [
  { dx: -150, dy: 420, rot: -200 },
  { dx: 170, dy: 380, rot: 240 },
  { dx: -90, dy: 330, rot: 160 },
  { dx: 110, dy: 300, rot: -260 },
];

const PUFFS = Array.from({ length: 12 }, (_, i) => {
  const a = (i / 12) * Math.PI * 2;
  const dist = 70 + (i % 3) * 30;
  return { dx: round1(Math.cos(a) * dist), dy: round1(Math.sin(a) * dist + 40), r: 4 + (i % 4) * 2 };
});

export function TimerSnowman() {
  return <SnowToy shape={RING_SHAPE} viewBox={`0 0 ${RING_SIZE} ${RING_SIZE}`} className="inset-0 size-full" />;
}

/** Vai dentro de um elemento `relative`: a neve fica apoiada na borda de cima. */
export function EdgeSnowman() {
  const ref = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const ro = new ResizeObserver(() => setWidth(Math.round(el.clientWidth)));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  return (
    <div ref={ref} aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-0">
      {width > 80 ? <SnowToy shape={edgeShape(width)} className="inset-x-0 top-0 h-px w-full" /> : null}
    </div>
  );
}

function SnowToy({
  shape,
  viewBox,
  className,
}: {
  shape: Shape;
  viewBox?: string;
  className: string;
}) {
  const { k, groundX, groundY } = shape;
  const uid = useId().replace(/:/g, "");
  const ballFill = `neve-bola-${uid}`;
  const snowFill = `neve-monte-${uid}`;
  const svgRef = useRef<SVGSVGElement>(null);
  const [balls, setBalls] = useState<Ball[]>([]);
  const [landed, setLanded] = useState<Set<number>>(() => new Set());
  const [drag, setDrag] = useState<Drag | null>(null);
  const [collapsing, setCollapsing] = useState(false);
  const [poof, setPoof] = useState<{ id: number; x: number; y: number } | null>(null);
  const nextId = useRef(1);
  const timers = useRef<number[]>([]);

  useEffect(() => {
    const pending = timers.current;
    return () => pending.forEach((t) => window.clearTimeout(t));
  }, []);

  function later(fn: () => void, ms: number) {
    timers.current.push(window.setTimeout(fn, ms));
  }

  /** ponteiro da tela → coordenadas do SVG */
  function toLocal(e: PointerEvent): { x: number; y: number } | null {
    const ctm = svgRef.current?.getScreenCTM();
    if (!ctm) return null;
    const p = new DOMPoint(e.clientX, e.clientY).matrixTransform(ctm.inverse());
    return { x: p.x, y: p.y };
  }

  function onDown(e: PointerEvent<SVGPathElement>) {
    if (collapsing || e.button > 0) return;
    const p = toLocal(e);
    if (!p) return;
    e.preventDefault();
    e.stopPropagation();
    try {
      (e.currentTarget as Element).setPointerCapture(e.pointerId);
    } catch {
      // ponteiro sem captura (ex.: já solto): segue sem ela
    }
    const below = balls[balls.length - 1];
    const maxR = below ? Math.max(shape.minR, below.r * SHRINK) : shape.baseMaxR;
    setDrag({ r: shape.startR, x: p.x, y: p.y, maxR });
  }

  function onMove(e: PointerEvent<SVGPathElement>) {
    if (!drag) return;
    const p = toLocal(e);
    if (!p) return;
    const dist = Math.hypot(p.x - drag.x, p.y - drag.y);
    setDrag({ ...drag, x: p.x, y: p.y, r: Math.min(drag.maxR, drag.r + dist * shape.grow) });
  }

  function onUp() {
    if (!drag) return;
    const current = drag;
    setDrag(null);

    if (current.r < shape.minR) {
      // bolinha pequena demais: vira pó
      const id = nextId.current++;
      setPoof({ id, x: current.x, y: current.y });
      later(() => setPoof((p) => (p?.id === id ? null : p)), 600);
      return;
    }

    const ball: Ball = { id: nextId.current++, r: current.r, fromX: current.x, fromY: current.y };
    const next = [...balls, ball];
    setBalls(next);
    // dois quadros: a bola aparece onde foi solta e só então voa para o boneco
    requestAnimationFrame(() =>
      requestAnimationFrame(() => setLanded((s) => new Set(s).add(ball.id))),
    );

    if (next.length >= MAX_BALLS) {
      later(() => setCollapsing(true), 650);
      later(() => {
        setBalls([]);
        setLanded(new Set());
        setCollapsing(false);
      }, 1650);
    }
  }

  const ys = stackCenters(balls, groundY);
  const top = balls.length - 1;
  const showFace = balls.length >= 2 && landed.has(balls[top]?.id);
  const torso = balls.length >= 3 ? 1 : -1;
  const headY = ys[top] ?? groundY;

  const scattered = (i: number, y: number): CSSProperties => {
    const s = SCATTER[i % SCATTER.length];
    return {
      transform: `translate(${groundX + s.dx * k}px, ${y + s.dy * k}px) rotate(${s.rot}deg) scale(0.6)`,
      opacity: 0,
      transition: "transform 0.95s cubic-bezier(0.5,0,0.9,0.6), opacity 0.95s ease-in",
    };
  };

  return (
    <svg
      ref={svgRef}
      viewBox={viewBox}
      className={`fokar-christmas-only pointer-events-none absolute z-10 overflow-visible ${className}`}
      aria-hidden
    >
      <defs>
        <radialGradient id={ballFill} cx="38%" cy="32%" r="75%">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="70%" stopColor="#eef6ff" />
          <stop offset="100%" stopColor="#c7dcf3" />
        </radialGradient>
        <linearGradient id={snowFill} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="100%" stopColor="#dbeafe" />
        </linearGradient>
      </defs>

      {/* monte de neve: é aqui que se arrasta */}
      <path
        d={shape.snowPath}
        fill={`url(#${snowFill})`}
        stroke="#bfdbfe"
        strokeWidth={Math.max(1, 2.5 * k)}
        strokeLinejoin="round"
        className="pointer-events-auto cursor-grab touch-none active:cursor-grabbing"
        style={{ filter: `drop-shadow(0 ${Math.max(1, 4 * k)}px ${Math.max(2, 6 * k)}px rgba(15,23,42,0.18))` }}
        onPointerDown={onDown}
        onPointerMove={onMove}
        onPointerUp={onUp}
        onPointerCancel={onUp}
        onClick={(e) => e.stopPropagation()}
      >
        <title>Arraste a neve para fazer uma bola de neve</title>
      </path>

      {/* bolas do boneco */}
      {balls.map((ball, i) => {
        const isLanded = landed.has(ball.id);
        const style: CSSProperties = collapsing
          ? scattered(i, ys[i])
          : {
              transform: `translate(${isLanded ? groundX : ball.fromX}px, ${isLanded ? ys[i] : ball.fromY}px)`,
              transition: isLanded ? "transform 0.55s cubic-bezier(0.34,1.5,0.6,1)" : "none",
            };
        return (
          <g key={ball.id} style={style}>
            <SnowBall r={ball.r} k={k} fill={ballFill} />
            {i === torso ? <Torso r={ball.r} k={k} /> : null}
          </g>
        );
      })}

      {/* rosto na bola de cima (aparece quando ela pousa) */}
      {showFace ? (
        <g
          key={`rosto-${balls[top].id}`}
          className="fokar-snow-face"
          style={collapsing ? scattered(top, headY) : { transform: `translate(${groundX}px, ${headY}px)` }}
        >
          <Face r={balls[top].r} k={k} />
        </g>
      ) : null}

      {/* nuvem de neve quando desmancha */}
      {collapsing
        ? PUFFS.map((puff, i) => (
            <circle
              key={i}
              cx={groundX}
              cy={ys[1] ?? groundY}
              r={puff.r * Math.max(k, 0.4)}
              fill="#ffffff"
              className="fokar-snow-puff"
              style={{ "--dx": `${puff.dx * k}px`, "--dy": `${puff.dy * k}px` } as CSSProperties}
            />
          ))
        : null}

      {/* bolinha pequena demais que se desfez */}
      {poof
        ? PUFFS.slice(0, 6).map((puff, i) => (
            <circle
              key={`${poof.id}-${i}`}
              cx={poof.x}
              cy={poof.y}
              r={puff.r * 0.7 * Math.max(k, 0.4)}
              fill="#ffffff"
              className="fokar-snow-puff"
              style={{ "--dx": `${puff.dx * 0.4 * k}px`, "--dy": `${puff.dy * 0.4 * k}px` } as CSSProperties}
            />
          ))
        : null}

      {/* a bola sendo feita, embaixo do ponteiro */}
      {drag ? (
        <g style={{ transform: `translate(${drag.x}px, ${drag.y}px)` }}>
          <SnowBall r={drag.r} k={k} fill={ballFill} />
        </g>
      ) : null}
    </svg>
  );
}

function SnowBall({ r, k, fill }: { r: number; k: number; fill: string }) {
  return (
    <>
      <circle r={r} fill={`url(#${fill})`} stroke="#a5c4e6" strokeWidth={Math.max(0.8, 2 * k)} />
      <circle cx={-r * 0.32} cy={-r * 0.36} r={r * 0.18} fill="#ffffff" opacity={0.8} />
    </>
  );
}

/** Rosto: olhos de carvão, nariz de cenoura e sorriso de pedrinhas. */
function Face({ r, k }: { r: number; k: number }) {
  const eye = Math.max(2.2 * k, r * 0.1);
  const smile = [-0.32, -0.16, 0, 0.16, 0.32];
  return (
    <>
      <circle cx={-r * 0.32} cy={-r * 0.2} r={eye} fill="#1e293b" />
      <circle cx={r * 0.32} cy={-r * 0.2} r={eye} fill="#1e293b" />
      <circle cx={-r * 0.32 - eye * 0.3} cy={-r * 0.2 - eye * 0.35} r={eye * 0.3} fill="#ffffff" />
      <circle cx={r * 0.32 - eye * 0.3} cy={-r * 0.2 - eye * 0.35} r={eye * 0.3} fill="#ffffff" />
      <path
        d={`M0 ${-r * 0.06} L${r * 0.62} ${r * 0.06} L0 ${r * 0.16} Z`}
        fill="#f97316"
        stroke="#c2410c"
        strokeWidth={Math.max(0.5, 1.2 * k)}
        strokeLinejoin="round"
      />
      {smile.map((dx, i) => (
        <circle
          key={i}
          cx={dx * r}
          cy={r * 0.36 + (0.1 - Math.abs(dx) * 0.5) * r * 0.9}
          r={Math.max(1.5 * k, r * 0.055)}
          fill="#334155"
        />
      ))}
      <ellipse cx={-r * 0.55} cy={r * 0.18} rx={r * 0.13} ry={r * 0.07} fill="#fda4af" opacity={0.6} />
      <ellipse cx={r * 0.55} cy={r * 0.18} rx={r * 0.13} ry={r * 0.07} fill="#fda4af" opacity={0.6} />
    </>
  );
}

/** Braços de graveto e botões na bola do meio. */
function Torso({ r, k }: { r: number; k: number }) {
  const w = Math.max(2.5 * k, r * 0.08);
  return (
    <g stroke="#78350f" strokeWidth={w} strokeLinecap="round" fill="none">
      <path d={`M${-r * 0.85} ${-r * 0.2} L${-r * 1.75} ${-r * 0.75} M${-r * 1.45} ${-r * 0.56} L${-r * 1.6} ${-r * 0.95}`} />
      <path d={`M${r * 0.85} ${-r * 0.2} L${r * 1.75} ${-r * 0.75} M${r * 1.45} ${-r * 0.56} L${r * 1.6} ${-r * 0.95}`} />
      <circle cx={0} cy={-r * 0.25} r={r * 0.07} fill="#1e293b" stroke="none" />
      <circle cx={0} cy={r * 0.15} r={r * 0.07} fill="#1e293b" stroke="none" />
    </g>
  );
}
