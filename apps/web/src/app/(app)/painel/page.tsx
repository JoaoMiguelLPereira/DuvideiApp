import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";

import {
  dayKey,
  formatDuration,
  termOf,
} from "@respondeaki/core";

import { AgendaCard } from "@/components/agenda-card";
import { SessionNote } from "@/components/session-note";
import { GoalEditor } from "@/components/goal-editor";
import { ScheduleGrid } from "@/components/schedule-grid";
import { ShareButton } from "@/components/share-button";
import { heatmapIntensity } from "@/components/heatmap";
import { StudyTimer } from "@/components/study-timer";
import { SubjectDaysChart } from "@/components/subject-days-chart";
import { Badge } from "@/components/ui/badge";
import { buttonClass } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { getCurrentUser } from "@/lib/session";
import { cn, formatDate, formatDateTime } from "@/lib/utils";
import { listAgenda } from "@/server/agenda";
import { listAttendance } from "@/server/attendance";
import { listClassSlots, listScheduleActivities } from "@/server/class-slots";
import { listSubjectsForSelect } from "@/server/documents";
import { listEnrollments } from "@/server/enrollments";
import { isPremium } from "@/server/premium";
import { getGoals, getStudyOverview } from "@/server/study";
import { getStudyStreak } from "@/server/streak";
import { Foca, FocaEmpty, type FocaMood } from "@/components/foca";

import { DeleteSessionButton } from "./delete-session-button";

export const metadata: Metadata = { title: "Painel" };

export default async function PainelPage() {
  const user = await getCurrentUser();
  if (!user) redirect("/entrar");

  const today = dayKey(new Date());
  const term = termOf(today);
  const [overview, subjects, goals, agenda, enrolled, slots, attendance, activities, streak] =
    await Promise.all([
      getStudyOverview(user.id),
      listSubjectsForSelect(user.id),
      getGoals(user.id),
      listAgenda(user.id, today),
      listEnrollments(user.id, term),
      listClassSlots(user.id, term),
      listAttendance(user.id, term),
      listScheduleActivities(user.id, term),
      getStudyStreak(user.id),
    ]);


  const globalGoal = goals.find((goal) => goal.subjectId === null);

  const active = overview.active
    ? {
        id: overview.active.id,
        status:
          overview.active.status === "PAUSED"
            ? ("PAUSED" as const)
            : ("RUNNING" as const),
        mode: overview.active.mode,
        startedAt: overview.active.startedAt.toISOString(),
        pausedSeconds: overview.active.pausedSeconds,
        pausedAt: overview.active.pausedAt?.toISOString() ?? null,
        subjectId: overview.active.subjectId,
        note: overview.active.note,
      }
    : null;

  const cards = [
    {
      label: "Hoje",
      value: formatDuration(overview.summary.todaySeconds),
      hint: "tempo estudado",
    },
    {
      label: "Últimos 7 dias",
      value: formatDuration(overview.summary.weekSeconds),
      hint: `${overview.summary.sessionsCount} sessões registradas`,
    },
    {
      label: "Sequência",
      value: `${streak.litToday ? "🔥 " : ""}${streak.streak} ${streak.streak === 1 ? "dia" : "dias"}`,
      hint: streak.litToday
        ? "fogo aceso hoje"
        : "poste 10 min no feed ou faça flashcards para acender",
    },
    {
      label: "Total (90 dias)",
      value: formatDuration(overview.summary.totalSeconds),
      hint: "desde o primeiro registro",
    },
  ];

  // o recado da foca muda com o fogo do dia (e fica brava à noite)
  const hour = Number(
    new Intl.DateTimeFormat("en-US", {
      hour: "numeric",
      hourCycle: "h23",
      timeZone: streak.timeZone,
    }).format(new Date()),
  );
  const recado: { mood: FocaMood; text: string } = streak.litToday
    ? {
        mood: "feliz",
        text:
          streak.streak > 1
            ? `Fogo aceso hoje: ${streak.streak} dias seguidos! Amanhã tem mais.`
            : "Fogo aceso hoje! Volte amanhã para somar mais um dia.",
      }
    : streak.streak > 0 && hour >= 20
      ? {
          mood: "bravo",
          text: `Vai deixar o fogo de ${streak.streak} ${streak.streak === 1 ? "dia" : "dias"} apagar?! Ainda dá tempo: 10 min e posta no feed.`,
        }
      : streak.streak > 0
        ? {
            mood: "pensando",
            text: `Falta acender o fogo de hoje para manter os ${streak.streak} ${streak.streak === 1 ? "dia" : "dias"}. 10 min no cronômetro e posta no feed.`,
          }
        : {
            mood: "feliz",
            text: "Bora acender o primeiro fogo? 10 min no cronômetro e posta no feed.",
          };

  return (
    <div className="space-y-6 sm:space-y-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div className="flex items-end gap-3">
          <Foca mood={recado.mood} size={76} className="-mb-1 drop-shadow-sm" />
          <div className="relative rounded-2xl rounded-bl-sm border-2 border-ink-200 bg-surface px-4 py-2.5">
            <h1 className="text-2xl font-semibold tracking-tight text-ink-900">
              Olá, {user.name.split(" ")[0]}!
            </h1>
            <p className="mt-0.5 text-sm text-ink-600">{recado.text}</p>
          </div>
        </div>
        <div className="flex w-full gap-2 sm:w-auto">
          <Link
            href="/biblioteca"
            className={buttonClass("secondary", "sm", "flex-1 sm:flex-none")}
          >
            Ver biblioteca
          </Link>
          <Link
            href="/enviar"
            className={buttonClass("primary", "sm", "flex-1 sm:flex-none")}
          >
            Enviar PDF
          </Link>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
        {cards.map((card) => (
          <Card key={card.label}>
            <CardContent>
              <p className="text-[11px] font-medium uppercase tracking-wide text-ink-400 sm:text-xs">
                {card.label}
              </p>
              <p className="mt-1.5 text-xl font-semibold tabular-nums text-ink-900 sm:mt-2 sm:text-2xl">
                {card.value}
              </p>
              <p className="mt-1 text-xs text-ink-400">{card.hint}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
        <div data-tour="timer">
          <StudyTimer active={active} subjects={subjects} />
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Últimas sessões</CardTitle>
          </CardHeader>
          <CardContent className="pt-2">
            {overview.recent.length === 0 ? (
              <FocaEmpty mood="pensando">
                Nenhuma sessão ainda. Inicie o cronômetro ao lado — a primeira é
                a mais difícil.
              </FocaEmpty>
            ) : (
              <ul className="divide-y divide-ink-100">
                {overview.recent.map((session) => (
                  <li key={session.id} className="space-y-2 py-3">
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <p className="truncate text-sm font-medium text-ink-800">
                          {session.subject?.name ?? "Estudo livre"}
                        </p>
                        <p className="text-xs text-ink-400">
                          {formatDateTime(session.startedAt)}
                        </p>
                      </div>
                      <span className="shrink-0 text-sm font-medium tabular-nums text-ink-700">
                        {formatDuration(session.durationSeconds ?? 0)}
                      </span>
                    </div>
                    <SessionNote
                      sessionId={session.id}
                      initialNote={session.note}
                    />
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex flex-wrap items-center gap-2">
                        {session.feedPost ? (
                          <Badge variant="success">no feed</Badge>
                        ) : session.status === "DONE" ? (
                          <Link
                            href={`/feed?sessao=${session.id}`}
                            className="text-xs font-medium text-link-700 hover:underline"
                          >
                            Publicar
                          </Link>
                        ) : null}
                        {session.visibility === "PUBLIC" ? (
                          <Badge variant="brand">público</Badge>
                        ) : null}
                        {session.status === "ABANDONED" ? (
                          <Badge variant="warning">auto</Badge>
                        ) : null}
                      </div>
                      <div className="ml-auto flex items-center gap-2">
                        <ShareButton
                          source={{ kind: "session", id: session.id }}
                          data={{
                            duration: formatDuration(session.durationSeconds ?? 0),
                            durationSeconds: session.durationSeconds ?? 0,
                            subject: session.subject?.name ?? "Estudo livre",
                            date: formatDate(session.startedAt),
                            handle: user.handle,
                            photoUrl: session.feedPost?.photo
                              ? `/api/feed/${session.feedPost.id}/photo`
                              : null,
                          }}
                        />
                        <DeleteSessionButton
                          sessionId={session.id}
                          label={`${session.subject?.name ?? "Estudo livre"}, ${formatDateTime(session.startedAt)}`}
                          published={session.feedPost !== null}
                        />
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </CardContent>
        </Card>
      </div>

      <Card id="grade" data-tour="materias" className="scroll-mt-20">
        <CardHeader className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <CardTitle>Grade de horários</CardTitle>
            <CardDescription>
              Aulas de {term} e as outras atividades fixas da semana. Clique num
              horário para adicionar.
            </CardDescription>
          </div>
          <Link
            href="/cronograma"
            className={buttonClass("secondary", "sm", "w-full sm:w-auto")}
          >
            Cronograma de estudos
          </Link>
        </CardHeader>
        <CardContent>
          <ScheduleGrid
            term={term}
            enrolled={enrolled}
            slots={slots}
            activities={activities}
            subjects={subjects}
          />
        </CardContent>
      </Card>

      <Card id="agenda" data-tour="agenda" className="scroll-mt-20">
        <CardHeader>
          <CardTitle>Agenda</CardTitle>
        </CardHeader>
        <CardContent>
          <AgendaCard
            items={agenda}
            subjects={subjects}
            today={today}
            premium={await isPremium(user.id)}
            classes={slots}
            attendance={attendance}
          />
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Estudo por matéria nos últimos 7 dias</CardTitle>
        </CardHeader>
        <CardContent>
          <SubjectDaysChart
            series={overview.bySubject.series}
            days={overview.bySubject.days}
          />
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Seu ritmo</CardTitle>
        </CardHeader>
        <CardContent className="grid gap-6 sm:grid-cols-[auto_1fr]">
          <div className="sm:w-56">
            <GoalEditor
              weeklyMinutes={globalGoal?.weeklyMinutes ?? null}
              weekSeconds={overview.summary.weekSeconds}
            />
          </div>
          <div>
            <p className="text-sm font-medium text-ink-600">Últimos 7 dias</p>
            <div className="mt-3 grid grid-cols-7 gap-1.5 sm:flex sm:flex-wrap sm:items-end">
              {overview.summary.days.map((day) => (
                <div
                  key={day.date}
                  title={`${day.date}: ${Math.round(day.seconds / 60)}min`}
                  className={cn(
                    "h-10 w-full rounded-md sm:w-8",
                    heatmapIntensity(day.seconds),
                  )}
                />
              ))}
            </div>
            <p className="mt-2 text-xs text-ink-400">
              Quanto mais escuro, mais tempo você estudou naquele dia.
            </p>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Seu perfil público</CardTitle>
        </CardHeader>
        <CardContent className="flex flex-col gap-4 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
          <div>
            <p className="text-sm text-ink-600">
              Compartilhe seu progresso:{" "}
              <Link
                href={`/u/${user.handle}`}
                className="font-mono text-sm text-link-700 hover:underline"
              >
                /u/{user.handle}
              </Link>
            </p>
            <p className="mt-1 text-xs text-ink-400">
              Mostra o heatmap, a sequência e as matérias mais estudadas — só o
              que você marcar como público.
            </p>
          </div>
          <div className="flex w-full gap-2 sm:w-auto">
            <Link
              href="/perfil/editar"
              className={buttonClass("secondary", "sm", "flex-1 sm:flex-none")}
            >
              Editar perfil
            </Link>
            <Link
              href={`/u/${user.handle}`}
              className={buttonClass("primary", "sm", "flex-1 sm:flex-none")}
            >
              Ver perfil
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
