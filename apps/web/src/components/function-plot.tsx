import { MathText } from "@/components/math-text";
import type { Plot } from "@/content/aulas/types";
import { cn } from "@/lib/utils";

const WIDTH = 480;
const HEIGHT = 320;
const SAMPLES = 400;

const COLORS = {
  1: "var(--series-1)",
  2: "var(--series-2)",
  3: "var(--series-3)",
} as const;

function integersBetween([from, to]: [number, number]): number[] {
  const first = Math.ceil(from);
  return Array.from({ length: Math.floor(to) - first + 1 }, (_, i) => first + i);
}

/** Gráfico de funções desenhado no servidor, sem JavaScript no browser. */
export function FunctionPlot({ plot, id }: { plot: Plot; id: string }) {
  const [x0, x1] = plot.x;
  const [y0, y1] = plot.y;
  const px = (x: number) => ((x - x0) / (x1 - x0)) * WIDTH;
  const py = (y: number) => HEIGHT - ((y - y0) / (y1 - y0)) * HEIGHT;
  const at = (x: number, y: number) => `${px(x).toFixed(1)},${py(y).toFixed(1)}`;
  const height = y1 - y0;

  function path(f: (x: number) => number): string {
    let d = "";
    let drawing = false;
    for (let i = 0; i <= SAMPLES; i++) {
      const x = x0 + ((x1 - x0) * i) / SAMPLES;
      const y = f(x);
      // longe da janela a linha é interrompida: não liga os dois lados de uma
      // assíntota
      if (!Number.isFinite(y) || y > y1 + height || y < y0 - height) {
        drawing = false;
        continue;
      }
      d += `${drawing ? "L" : "M"}${at(x, y)}`;
      drawing = true;
    }
    return d;
  }

  function areaPath({ top, bottom, from, to }: NonNullable<Plot["area"]>) {
    const xs = Array.from({ length: 61 }, (_, i) => from + ((to - from) * i) / 60);
    const upper = xs.map((x) => at(x, top(x)));
    const lower = [...xs].reverse().map((x) => at(x, bottom(x)));
    return `M${[...upper, ...lower].join("L")}Z`;
  }

  const bars = plot.rectangles;
  const barWidth = bars ? (bars.to - bars.from) / bars.count : 0;
  const clip = `recorte-${id}`;

  return (
    <figure className="rounded-xl bg-ink-50 p-2.5 ring-1 ring-inset ring-ink-100 sm:p-4">
      <svg
        viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
        role="img"
        aria-label={plot.alt}
        className="mx-auto h-auto w-full max-w-lg"
      >
        <defs>
          <clipPath id={clip}>
            <rect width={WIDTH} height={HEIGHT} />
          </clipPath>
        </defs>

        <g className="stroke-ink-100" strokeWidth="1">
          {integersBetween(plot.x).map((x) => (
            <line key={`x${x}`} x1={px(x)} x2={px(x)} y1={0} y2={HEIGHT} />
          ))}
          {integersBetween(plot.y).map((y) => (
            <line key={`y${y}`} x1={0} x2={WIDTH} y1={py(y)} y2={py(y)} />
          ))}
        </g>
        <g className="stroke-ink-300" strokeWidth="1.5">
          <line x1={0} x2={WIDTH} y1={py(0)} y2={py(0)} />
          <line x1={px(0)} x2={px(0)} y1={0} y2={HEIGHT} />
        </g>
        <g className="fill-ink-500" fontSize="14">
          {integersBetween(plot.x)
            .filter((x) => x !== 0 && x > x0 && x < x1)
            .map((x) => (
              <text key={x} x={px(x)} y={py(0) + 17} textAnchor="middle">
                {String(x).replace("-", "−")}
              </text>
            ))}
          {integersBetween(plot.y)
            .filter((y) => y !== 0 && y > y0 && y < y1)
            .map((y) => (
              <text key={y} x={px(0) - 6} y={py(y) + 5} textAnchor="end">
                {String(y).replace("-", "−")}
              </text>
            ))}
        </g>

        <g clipPath={`url(#${clip})`}>
          {plot.area ? (
            <path d={areaPath(plot.area)} fill={COLORS[3]} fillOpacity="0.28" />
          ) : null}
          {bars
            ? Array.from({ length: bars.count }, (_, i) => {
                const left = bars.from + i * barWidth;
                const top = bars.f(left + barWidth / 2);
                return (
                  <rect
                    key={i}
                    x={px(left) + 1}
                    y={py(top)}
                    width={Math.max(0, px(left + barWidth) - px(left) - 2)}
                    height={py(0) - py(top)}
                    fill={COLORS[3]}
                    fillOpacity="0.4"
                  />
                );
              })
            : null}
          {plot.guides?.map((guide, index) => (
            <line
              key={index}
              x1={guide.x === undefined ? 0 : px(guide.x)}
              x2={guide.x === undefined ? WIDTH : px(guide.x)}
              y1={guide.y === undefined ? 0 : py(guide.y)}
              y2={guide.y === undefined ? HEIGHT : py(guide.y)}
              className="stroke-ink-500"
              strokeWidth="1.5"
              strokeDasharray="4 4"
            />
          ))}
          {plot.paths?.map((item, index) => (
            <path
              key={`caminho-${index}`}
              d={Array.from({ length: SAMPLES + 1 }, (_, i) => {
                const t = item.t[0] + ((item.t[1] - item.t[0]) * i) / SAMPLES;
                const [x, y] = item.at(t);
                return `${i === 0 ? "M" : "L"}${at(x, y)}`;
              }).join("")}
              fill="none"
              stroke={COLORS[item.color]}
              strokeWidth="2.5"
              strokeLinejoin="round"
            />
          ))}
          {plot.curves.map((curve) => (
            <path
              key={curve.label}
              d={path(curve.f)}
              fill="none"
              stroke={COLORS[curve.color]}
              strokeWidth="2.5"
              strokeLinejoin="round"
              strokeDasharray={curve.dashed ? "7 5" : undefined}
            />
          ))}
        </g>

        {plot.points?.map((point) => {
          // perto da borda direita o nome vai para a esquerda do ponto
          const left = px(point.x) > WIDTH * 0.75;
          return (
            <g key={`${point.x};${point.y}`}>
              <circle
                cx={px(point.x)}
                cy={py(point.y)}
                r="4.5"
                className={
                  point.open ? "fill-ink-50 stroke-ink-900" : "fill-ink-900 stroke-ink-50"
                }
                strokeWidth="2"
              />
              {point.label ? (
                <text
                  x={px(point.x) + (left ? -10 : 10)}
                  y={py(point.y) - 9}
                  textAnchor={left ? "end" : "start"}
                  fontSize="15"
                  className="fill-ink-900 stroke-ink-50"
                  strokeWidth="3"
                  paintOrder="stroke"
                >
                  {point.label}
                </text>
              ) : null}
            </g>
          );
        })}
      </svg>

      <figcaption className="mt-3 space-y-2 text-center text-xs text-ink-500">
        <ul
          className={cn(
            "flex flex-wrap justify-center gap-x-4 gap-y-1 text-ink-600",
            plot.hideLegend && "hidden",
          )}
        >
          {plot.curves.map((curve) => (
            <li key={curve.label} className="flex items-center gap-2">
              <svg width="20" height="4" aria-hidden>
                <line
                  x1="0"
                  x2="20"
                  y1="2"
                  y2="2"
                  stroke={COLORS[curve.color]}
                  strokeWidth="3"
                  strokeDasharray={curve.dashed ? "5 3" : undefined}
                />
              </svg>
              {curve.label}
            </li>
          ))}
        </ul>
        {plot.caption ? (
          <p>
            <MathText>{plot.caption}</MathText>
          </p>
        ) : null}
      </figcaption>
    </figure>
  );
}
