import { Foca } from "@/components/foca";
import { cn } from "@/lib/utils";

const WEEKDAY = ["D", "S", "T", "Q", "Q", "S", "S"];
const WEEKDAY_NAME = [
  "domingo",
  "segunda",
  "terça",
  "quarta",
  "quinta",
  "sexta",
  "sábado",
];

function weekdayOf(date: string): number {
  // meio-dia em UTC: o dia não muda com fuso nenhum
  return new Date(`${date}T12:00:00Z`).getUTCDay();
}

function dias(count: number): string {
  return count === 1 ? "1 dia" : `${count} dias`;
}

const HOW_TO =
  "Para acender: poste no feed uma sessão de 10 min ou mais, ou estude flashcards.";

/**
 * O fogo da sequência. Aceso (laranja) quando a pessoa já estudou hoje;
 * cinza, mas com o número da sequência, enquanto ainda não estudou. Um dia
 * inteiro sem estudo zera. Embaixo, os últimos 7 dias, um foguinho por dia.
 */
export function StreakFlame({
  streak,
  bestStreak,
  litToday,
  week,
  isOwn,
  firstName,
  className,
}: {
  streak: number;
  bestStreak: number;
  litToday: boolean;
  /** últimos 7 dias, do mais antigo para hoje */
  week: { date: string; lit: boolean }[];
  isOwn: boolean;
  firstName: string;
  className?: string;
}) {
  let message: string;
  if (isOwn) {
    message = litToday
      ? streak === 1
        ? "Fogo aceso! Volte amanhã para somar mais um dia."
        : "Fogo aceso hoje. Amanhã tem mais!"
      : streak > 0
        ? `Seu fogo está apagado hoje. Acenda para não perder ${streak === 1 ? "o dia" : `os ${streak} dias`}!`
        : "Sem sequência ainda. Acenda o fogo hoje!";
  } else {
    message = litToday
      ? `${firstName} já acendeu o fogo hoje.`
      : streak > 0
        ? `${firstName} ainda não acendeu o fogo hoje.`
        : `${firstName} está sem sequência.`;
  }

  return (
    <section
      aria-label={`Sequência de ${dias(streak)}, fogo ${litToday ? "aceso" : "apagado"} hoje`}
      className={cn(
        "flex flex-col gap-4 rounded-2xl p-4 sm:flex-row sm:items-center sm:gap-5",
        litToday
          ? "bg-gradient-to-br from-orange-500 via-orange-500 to-amber-400 text-white shadow-lg shadow-orange-500/25"
          : "border border-ink-200 bg-ink-100 text-ink-600",
        className,
      )}
    >
      <div className="flex items-center gap-3">
        <span
          aria-hidden
          className={cn(
            "text-5xl leading-none sm:text-6xl",
            litToday ? "fokar-flame" : "opacity-50 grayscale",
          )}
        >
          🔥
        </span>
        <div>
          <p
            className={cn(
              "text-4xl font-bold leading-none tabular-nums sm:text-5xl",
              litToday ? "text-white" : "text-ink-500",
            )}
          >
            {streak}
          </p>
          <p
            className={cn(
              "mt-1 text-sm font-semibold",
              litToday ? "text-white/90" : "text-ink-500",
            )}
          >
            {streak === 1 ? "dia seguido" : "dias seguidos"}
          </p>
        </div>
      </div>

      <div className="min-w-0 flex-1 space-y-2">
        <ol className="flex gap-1.5" aria-label="Últimos 7 dias">
          {week.map((day, index) => {
            const today = index === week.length - 1;
            const weekday = weekdayOf(day.date);
            return (
              <li
                key={day.date}
                className="flex flex-col items-center gap-0.5"
                aria-label={`${today ? "hoje" : WEEKDAY_NAME[weekday]}: fogo ${day.lit ? "aceso" : "apagado"}`}
              >
                <span
                  aria-hidden
                  className={cn(
                    "flex size-8 items-center justify-center rounded-full text-base",
                    day.lit
                      ? litToday
                        ? "bg-white/25"
                        : "bg-orange-100"
                      : litToday
                        ? "bg-black/10"
                        : "bg-ink-200/70",
                    today && "ring-2 ring-current/40",
                  )}
                >
                  <span className={day.lit ? undefined : "opacity-30 grayscale"}>
                    🔥
                  </span>
                </span>
                <span
                  aria-hidden
                  className={cn(
                    "text-[10px] font-semibold",
                    litToday ? "text-white/80" : "text-ink-400",
                  )}
                >
                  {today ? "hoje" : WEEKDAY[weekday]}
                </span>
              </li>
            );
          })}
        </ol>
        <p
          className={cn(
            "text-sm font-medium",
            litToday ? "text-white" : "text-ink-700",
          )}
        >
          {message}
        </p>
        {isOwn && !litToday ? (
          <p className="text-xs text-ink-500">{HOW_TO}</p>
        ) : null}
        {bestStreak > 0 ? (
          <p className={cn("text-xs", litToday ? "text-white/80" : "text-ink-400")}>
            🏆 Recorde: {dias(bestStreak)}
            {bestStreak === streak && streak > 1 ? " (é agora!)" : ""}
          </p>
        ) : null}
      </div>
      <Foca
        mood={litToday ? "feliz" : streak > 0 ? "triste" : "dormindo"}
        size={96}
        className="-my-2 hidden self-center drop-shadow-md sm:ml-auto sm:block"
      />
    </section>
  );
}

/**
 * Foguinho com o número no canto da foto do perfil: laranja quando já
 * acendeu hoje, cinza enquanto não (a sequência continua valendo).
 */
export function StreakAvatarBadge({
  streak,
  litToday,
}: {
  streak: number;
  litToday: boolean;
}) {
  if (streak <= 0) return null;
  return (
    <span
      className={cn(
        "absolute -right-2 -bottom-2 flex items-center gap-0.5 rounded-full border-2 border-surface px-1.5 py-0.5 text-xs font-bold text-white shadow-md tabular-nums",
        litToday ? "bg-orange-500" : "bg-ink-400",
      )}
      aria-label={`${dias(streak)} seguidos, fogo ${litToday ? "aceso" : "apagado"} hoje`}
    >
      <span aria-hidden className={litToday ? undefined : "grayscale"}>
        🔥
      </span>
      {streak}
    </span>
  );
}
