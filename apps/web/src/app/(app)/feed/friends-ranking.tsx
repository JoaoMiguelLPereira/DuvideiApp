import Link from "next/link";

import { formatDuration } from "@respondeaki/core";

import { Avatar } from "@/components/avatar";
import { buttonClass } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import {
  getFriendsRanking,
  RANKING_DAYS,
  type RankingEntry,
  type RankingPeriod,
} from "@/server/friends";
import { Foca } from "@/components/foca";

const MEDALS: Record<number, string> = { 1: "🥇", 2: "🥈", 3: "🥉" };

function timeLabel(seconds: number): string {
  return seconds > 0 ? formatDuration(seconds) : "ainda não estudou";
}

/** Quanto falta para alcançar quem está logo acima. */
function chaseText(entries: RankingEntry[]): string | null {
  const meIndex = entries.findIndex((entry) => entry.isMe);
  if (meIndex < 0 || entries.length < 2) return null;
  const me = entries[meIndex];
  if (me.position === 1) {
    const second = entries.find((entry) => !entry.isMe);
    if (!second || second.seconds === me.seconds) {
      return "Você está empatado no topo. Bora desempatar!";
    }
    return `Você lidera com ${formatDuration(me.seconds - second.seconds)} de vantagem.`;
  }
  const ahead = [...entries.slice(0, meIndex)]
    .reverse()
    .find((entry) => entry.seconds > me.seconds);
  if (!ahead) return null;
  const firstName = ahead.name.split(" ")[0];
  return `Faltam ${formatDuration(ahead.seconds - me.seconds)} para passar ${firstName}.`;
}

export async function FriendsRanking({
  userId,
  period,
}: {
  userId: string;
  period: RankingPeriod;
}) {
  const { entries, friendCount } = await getFriendsRanking(userId, period);
  const chase = chaseText(entries);

  return (
    <div className="space-y-4">
      <nav className="flex gap-2" aria-label="Período do ranking">
        {(Object.keys(RANKING_DAYS) as RankingPeriod[]).map((key) => (
          <Link
            key={key}
            href={`/feed?ver=ranking${key === "semana" ? "" : `&periodo=${key}`}`}
            aria-current={key === period ? "page" : undefined}
            className={buttonClass(key === period ? "primary" : "secondary", "sm")}
          >
            {key === "semana" ? "Últimos 7 dias" : "Últimos 30 dias"}
          </Link>
        ))}
      </nav>

      {friendCount === 0 ? (
        <Card>
          <CardContent className="space-y-3 py-8 text-center">
            <Foca mood="comemorando" size={104} className="mx-auto" />
            <p className="text-base font-semibold text-ink-900">
              Chame seus amigos para competir
            </p>
            <p className="mx-auto max-w-sm text-sm text-ink-500">
              Quando você segue alguém e a pessoa segue você de volta, vocês
              viram amigos e entram no ranking de horas estudadas um do outro.
            </p>
            <Link href="/pessoas" className={buttonClass("primary", "sm")}>
              Encontrar pessoas
            </Link>
          </CardContent>
        </Card>
      ) : null}

      {chase ? (
        <p className="rounded-2xl bg-brand-50 px-4 py-3 text-sm font-medium text-link-700">
          {chase}
        </p>
      ) : null}

      <Card>
        <CardContent className="py-2">
          <ol className="divide-y divide-ink-100">
            {entries.map((entry) => (
              <li
                key={entry.id}
                className={cn(
                  "-mx-3 flex items-center gap-3 rounded-xl px-3 py-3",
                  entry.isMe && "bg-brand-50/60",
                )}
              >
                <span className="w-7 shrink-0 text-center text-sm font-semibold tabular-nums text-ink-500">
                  {MEDALS[entry.position] && entry.seconds > 0 ? (
                    <span aria-label={`${entry.position}º lugar`}>
                      {MEDALS[entry.position]}
                    </span>
                  ) : (
                    `${entry.position}º`
                  )}
                </span>
                <Link href={`/u/${entry.handle}`} className="relative shrink-0">
                  <Avatar
                    src={entry.avatarUrl}
                    name={entry.name}
                    className="size-10 rounded-xl text-sm"
                  />
                  {entry.studyingNow ? (
                    <span
                      className="absolute -right-0.5 -bottom-0.5 size-3 rounded-full bg-emerald-500 ring-2 ring-surface"
                      title="Estudando agora"
                    />
                  ) : null}
                </Link>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium text-ink-900">
                    <Link href={`/u/${entry.handle}`} className="hover:underline">
                      {entry.isMe ? "Você" : entry.name}
                    </Link>
                  </p>
                  <p className="text-xs text-ink-500">
                    @{entry.handle}
                    {entry.studyingNow ? " · estudando agora" : ""}
                  </p>
                </div>
                <span
                  className={cn(
                    "shrink-0 text-sm tabular-nums",
                    entry.seconds > 0
                      ? "font-semibold text-ink-900"
                      : "text-ink-400",
                  )}
                >
                  {timeLabel(entry.seconds)}
                </span>
              </li>
            ))}
          </ol>
        </CardContent>
      </Card>

      <p className="text-center text-xs text-ink-400">
        Conta o tempo das sessões encerradas no cronômetro. Só você e seus
        amigos veem este ranking.
      </p>
    </div>
  );
}
