import {
  formatDuration,
  OTHER_SUBJECTS_KEY,
  type SubjectDay,
  type SubjectSeries,
} from "@respondeaki/core";

/**
 * Cores das matérias, em ordem fixa (validadas para daltonismo, lado a lado, no
 * claro e no escuro). `text` é a cor do nome escrito dentro da faixa.
 */
const PALETTE = [
  { fill: "var(--series-1)", text: "var(--series-1-text)" },
  { fill: "var(--series-2)", text: "#0b0b0b" },
  { fill: "var(--series-3)", text: "#0b0b0b" },
  { fill: "var(--series-4)", text: "#0b0b0b" },
  { fill: "var(--series-5)", text: "#0b0b0b" },
];
const OTHER_COLOR = { fill: "var(--series-other)", text: "var(--series-other-text)" };

function weekday(isoDate: string): string {
  return new Intl.DateTimeFormat("pt-BR", { weekday: "long", timeZone: "UTC" })
    .format(new Date(`${isoDate}T00:00:00Z`))
    .replace("-feira", "");
}

function shortDate(isoDate: string): string {
  const [, month, day] = isoDate.split("-");
  return `${day}/${month}`;
}

/** Uma barra por dia, dividida pelo tempo de cada matéria. */
export function SubjectDaysChart({
  series,
  days,
  emptyText,
}: {
  series: SubjectSeries[];
  days: SubjectDay[];
  emptyText?: string;
}) {
  if (series.length === 0) {
    return (
      <p className="py-4 text-sm text-ink-500">
        {emptyText ??
          `Nenhuma sessão nos últimos ${days.length} dias. Finalize uma no cronômetro e ela aparece aqui.`}
      </p>
    );
  }

  const colors = new Map(
    series.map((item, index) => [
      item.key,
      item.key === OTHER_SUBJECTS_KEY
        ? OTHER_COLOR
        : (PALETTE[index] ?? OTHER_COLOR),
    ]),
  );
  const names = new Map(series.map((item) => [item.key, item.name]));
  const longest = Math.max(...days.map((day) => day.total));
  const recentFirst = [...days].reverse();

  return (
    <div>
      <ul className="flex flex-wrap gap-x-4 gap-y-1.5" aria-label="Matérias">
        {series.map((item) => (
          <li
            key={item.key}
            className="flex min-w-0 items-center gap-2 text-xs text-ink-600"
          >
            <span
              aria-hidden
              className="size-2.5 shrink-0 rounded-sm"
              style={{ backgroundColor: colors.get(item.key)?.fill }}
            />
            <span className="truncate">{item.name}</span>
          </li>
        ))}
      </ul>

      <ul className="mt-4 space-y-1">
        {recentFirst.map((day, index) => (
          <li
            key={day.date}
            tabIndex={day.total > 0 ? 0 : undefined}
            className="group relative flex items-center gap-3 rounded-lg py-1 outline-none focus-visible:ring-2 focus-visible:ring-brand-500"
          >
            <span className="w-16 shrink-0 text-xs leading-tight text-ink-600">
              {index === 0 ? "hoje" : weekday(day.date)}
              <span className="block text-ink-400">{shortDate(day.date)}</span>
            </span>

            <div className="flex min-w-0 flex-1 items-center gap-2">
              {day.total > 0 ? (
                <div
                  aria-hidden
                  className="flex h-6 min-w-1 gap-0.5 overflow-hidden rounded-r"
                  // deixa espaço para o total na ponta da barra mais longa
                  style={{
                    width: `calc((100% - 5rem) * ${day.total / longest})`,
                  }}
                >
                  {day.parts.map((part) => (
                    <div
                      key={part.key}
                      // o nome que não cabe inteiro quebra para a linha de
                      // baixo, escondida: nunca aparece cortado
                      className="flex h-6 min-w-0.5 flex-wrap overflow-hidden"
                      style={{
                        flex: `${part.seconds} 1 0%`,
                        backgroundColor: colors.get(part.key)?.fill,
                      }}
                    >
                      <span className="h-6 w-px" />
                      <span
                        className="whitespace-nowrap px-2 text-xs leading-6"
                        style={{ color: colors.get(part.key)?.text }}
                      >
                        {names.get(part.key)}
                      </span>
                    </div>
                  ))}
                </div>
              ) : null}
              <span
                className={
                  day.total > 0
                    ? "shrink-0 text-xs font-medium tabular-nums text-ink-700"
                    : "text-xs text-ink-400"
                }
              >
                {day.total > 0 ? formatDuration(day.total) : "sem estudo"}
              </span>
            </div>

            {day.total > 0 ? (
              <div
                role="tooltip"
                className="pointer-events-none invisible absolute left-0 top-full z-10 w-max max-w-full rounded-xl bg-surface px-3 py-2 text-xs opacity-0 shadow-lg ring-1 ring-ink-200 transition-opacity group-hover:visible group-hover:opacity-100 group-focus-visible:visible group-focus-visible:opacity-100 group-focus-within:visible group-focus-within:opacity-100 sm:left-16 sm:max-w-[calc(100%-4rem)]"
              >
                <ul className="space-y-1">
                  {day.parts.map((part) => (
                    <li key={part.key} className="flex items-center gap-2">
                      <span
                        aria-hidden
                        className="h-0.5 w-3 shrink-0 rounded-full"
                        style={{ backgroundColor: colors.get(part.key)?.fill }}
                      />
                      <strong className="shrink-0 font-semibold tabular-nums text-ink-900">
                        {formatDuration(part.seconds)}
                      </strong>
                      <span className="truncate text-ink-500">
                        {names.get(part.key)}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}
          </li>
        ))}
      </ul>

      <details className="mt-4 text-sm">
        <summary className="w-fit cursor-pointer text-xs font-medium text-link-700 hover:underline">
          Ver em tabela
        </summary>
        <div className="mt-3 overflow-x-auto">
          <table className="w-full text-left text-xs text-ink-700">
            <thead className="text-ink-500">
              <tr>
                <th scope="col" className="py-1.5 pr-4 font-medium">
                  Dia
                </th>
                {series.map((item) => (
                  <th
                    key={item.key}
                    scope="col"
                    className="whitespace-nowrap py-1.5 pr-4 font-medium"
                  >
                    {item.name}
                  </th>
                ))}
                <th scope="col" className="py-1.5 font-medium">
                  Total
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-ink-100">
              {recentFirst.map((day) => (
                <tr key={day.date}>
                  <th
                    scope="row"
                    className="whitespace-nowrap py-1.5 pr-4 font-normal"
                  >
                    {weekday(day.date)}, {shortDate(day.date)}
                  </th>
                  {series.map((item) => {
                    const part = day.parts.find(({ key }) => key === item.key);
                    return (
                      <td
                        key={item.key}
                        className="whitespace-nowrap py-1.5 pr-4 tabular-nums"
                      >
                        {part ? formatDuration(part.seconds) : "—"}
                      </td>
                    );
                  })}
                  <td className="whitespace-nowrap py-1.5 font-medium tabular-nums">
                    {day.total > 0 ? formatDuration(day.total) : "—"}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </details>
    </div>
  );
}
