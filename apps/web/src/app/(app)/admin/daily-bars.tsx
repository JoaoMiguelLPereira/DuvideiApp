import { Card, CardContent } from "@/components/ui/card";

const shortDay = new Intl.DateTimeFormat("pt-BR", {
  day: "2-digit",
  month: "2-digit",
  timeZone: "UTC",
});
const number = new Intl.NumberFormat("pt-BR", { maximumFractionDigits: 1 });

/** Barras por dia de uma série só: o título nomeia a série, sem legenda. */
export function DailyBars({
  title,
  data,
  unit,
}: {
  title: string;
  data: { day: string; value: number }[];
  unit: string;
}) {
  const max = Math.max(...data.map((item) => item.value), 0);
  const total = data.reduce((sum, item) => sum + item.value, 0);
  const label = (day: string) => shortDay.format(new Date(`${day}T00:00:00Z`));

  return (
    <Card>
      <CardContent className="py-4">
        <div className="flex items-baseline justify-between gap-2">
          <p className="text-sm font-medium text-ink-800">{title}</p>
          <p className="text-xs tabular-nums text-ink-500">
            total: {number.format(total)} {unit}
          </p>
        </div>

        <div className="mt-4 flex h-32 items-end gap-[2px] border-b border-ink-200" role="list">
          {data.map((item) => (
            <div
              key={item.day}
              role="listitem"
              className="group relative flex h-full flex-1 items-end"
              aria-label={`${label(item.day)}: ${number.format(item.value)} ${unit}`}
            >
              <div
                className="w-full rounded-t-[4px] bg-brand-500 transition-opacity group-hover:opacity-80"
                style={{ height: max > 0 ? `${(item.value / max) * 100}%` : "0%", minHeight: item.value > 0 ? 2 : 0 }}
              />
              <span className="pointer-events-none absolute bottom-full left-1/2 z-10 mb-1 hidden -translate-x-1/2 whitespace-nowrap rounded-md bg-ink-900 px-2 py-1 text-xs text-ink-50 shadow group-hover:block">
                {label(item.day)} · {number.format(item.value)} {unit}
              </span>
            </div>
          ))}
        </div>
        <div className="mt-1 flex justify-between text-[11px] tabular-nums text-ink-500">
          <span>{label(data[0]?.day ?? "")}</span>
          <span>{label(data[data.length - 1]?.day ?? "")}</span>
        </div>
      </CardContent>
    </Card>
  );
}
