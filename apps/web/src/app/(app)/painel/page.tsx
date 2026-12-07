import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";

import {
  dayKey,
  formatDuration,
  MIN_FEED_SESSION_SECONDS,
  termOf,
} from "@respondeaki/core";

import { AgendaCard } from "@/components/agenda-card";
import { GoalEditor } from "@/components/goal-editor";
import { ScheduleGrid } from "@/components/schedule-grid";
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

import { ShareButton } from "../feed/share-button";
import { DeleteSessionButton } from "./delete-session-button";

export const metadata: Metadata = { title: "Painel" };

export default async function PainelPage() {
  const user = await getCurrentUser();
  if (!user) redirect("/entrar");

  const today = dayKey(new Date());
  const term = termOf(today);
  const [overview, subjects, goals, agenda, enrolled, slots, attendance, activities] =
    await Promise.all([
      getStudyOverview(user.id),
      listSubjectsForSelect(user.id),
      getGoals(user.id),
      listAgenda(user.id, today),
      listEnrollments(user.id, term),
      listClassSlots(user.id, term),
      listAttendance(user.id, term),
      listScheduleActivities(user.id, term),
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
      value: `${overview.summary.streak} ${overview.summary.streak === 1 ? "dia" : "dias"}`,
      hint: "dias seguidos estudando",
    },
    {
      label: "Total (90 dias)",
      value: formatDuration(overview.summary.totalSeconds),
      hint: "desde o primeiro registro",
    },
  ];

  return (
    <div className="space-y-6 sm:space-y-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-ink-900">
            Olá, {user.name.split(" ")[0]} 👋
          </h1>
          <p className="mt-1 text-sm text-ink-500">
            Bora somar mais uma sessão de estudo hoje?
          </p>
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
              <p className="py-6 text-sm text-ink-500">
                Nenhuma sessão ainda. Inicie o cronômetro ao lado — a primeira é
                a mais difícil.
              </p>
            ) : (
              <ul className="divide-y divide-ink-100">
                {overview.recent.map((session) => (
                  <li
                    key={session.id}
                    className="flex flex-col gap-2 py-3 sm:flex-row sm:items-center sm:justify-between sm:gap-3"
                  >
                    <div className="min-w-0">
                      <p className="truncate text-sm font-medium text-ink-800">
                        {session.subject?.name ?? "Estudo livre"}
                      </p>
                      <p className="text-xs text-ink-400">
                        {formatDateTime(session.startedAt)}
                      </p>
                    </div>
                    <div className="flex flex-wrap items-center justify-between gap-2 sm:justify-end">
                      <div className="flex flex-wrap items-center gap-2">
                        {session.feedPost ? (
                          <Badge variant="success">no feed</Badge>
                        ) : session.status === "DONE" &&
                          (session.durationSeconds ?? 0) >=
                            MIN_FEED_SESSION_SECONDS ? (
                          <Link
                            href={`/feed?sessao=${session.id}`}
                            className="text-xs font-medium text-link-700 hover:underline"
                          >
                            Publicar
                          </Link>
                        ) : session.status === "DONE" ? (
                          // sem isso o "Publicar" só some, sem explicar
                          <span
                            className="text-xs text-ink-400"
                            title={`Só dá para publicar no feed sessões de ${MIN_FEED_SESSION_SECONDS / 60} minuto ou mais. Compartilhar no story vale para qualquer uma.`}
                          >
                            curta para o feed
                          </span>
                        ) : null}
                        {session.visibility === "PUBLIC" ? (
                          <Badge variant="brand">público</Badge>
                        ) : null}
                        {session.status === "ABANDONED" ? (
                          <Badge variant="warning">auto</Badge>
                        ) : null}
                      </div>
                      <div className="ml-auto flex items-center gap-2 sm:ml-0">
                        <span className="text-sm font-medium tabular-nums text-ink-700">
                          {formatDuration(session.durationSeconds ?? 0)}
                        </span>
                        {session.status === "DONE" &&
                        (session.durationSeconds ?? 0) > 0 ? (
                          // story sem precisar publicar no feed
                          <ShareButton
                            postId={`sessao-${session.id}`}
                            statsUrl={`/api/study-sessions/${session.id}/share`}
                            size="xs"
                            data={{
                              duration: formatDuration(session.durationSeconds ?? 0),
                              durationSeconds: session.durationSeconds ?? 0,
                              subject: session.subject?.name ?? "Estudo livre",
                              date: formatDate(session.startedAt),
                              handle: user.handle,
                              photoUrl: null,
                            }}
                          />
                        ) : null}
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
