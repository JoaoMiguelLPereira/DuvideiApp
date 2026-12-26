import type { Metadata } from "next";
import { redirect } from "next/navigation";

import { Card, CardContent } from "@/components/ui/card";
import { lessonPath } from "@/lib/content-paths";
import { getCurrentUser, isAdmin } from "@/lib/session";
import { getSiteMetrics, listUsersForAdmin, METRIC_DAYS } from "@/server/admin";
import { listExamSubmissionsForAdmin } from "@/server/exam-submissions";
import { lessonVideoCourseOptions, listLessonVideos } from "@/server/lesson-videos";

import { AdminExamSubmissions } from "./admin-exam-submissions";
import { AdminLessonVideos } from "./admin-lesson-videos";
import { AdminUsers } from "./admin-users";
import { DailyBars } from "./daily-bars";

export const metadata: Metadata = { title: "Administração" };
export const dynamic = "force-dynamic";

const integer = new Intl.NumberFormat("pt-BR");
const hours = new Intl.NumberFormat("pt-BR", { maximumFractionDigits: 1 });

function Stat({ label, value, hint }: { label: string; value: string; hint?: string }) {
  return (
    <Card>
      <CardContent className="py-4">
        <p className="text-xs font-medium text-ink-500">{label}</p>
        <p className="mt-1 text-2xl font-semibold tabular-nums text-ink-900">{value}</p>
        {hint ? <p className="mt-0.5 text-xs text-ink-500">{hint}</p> : null}
      </CardContent>
    </Card>
  );
}

export default async function AdminPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; provas?: string }>;
}) {
  const user = await getCurrentUser();
  if (!user) redirect("/entrar");
  if (!isAdmin(user)) redirect("/painel");

  const { q = "", provas = "abertas" } = await searchParams;
  const examStatus = (["PENDING", "IN_REVIEW", "PUBLISHED", "REJECTED"] as const).find(
    (item) => item === provas,
  );
  const [metrics, list, videos, exams] = await Promise.all([
    getSiteMetrics(),
    listUsersForAdmin(q),
    listLessonVideos(),
    listExamSubmissionsForAdmin(examStatus),
  ]);

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight text-ink-900">Administração</h1>
        <p className="mt-1 text-sm text-ink-500">
          Métricas do site e gestão das contas. Visível só para administradores.
        </p>
      </div>

      <section className="space-y-3" aria-labelledby="metricas">
        <h2 id="metricas" className="text-base font-semibold text-ink-900">
          Métricas
        </h2>
        <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
          <Stat
            label="Contas"
            value={integer.format(metrics.users.total)}
            hint={`${integer.format(metrics.users.verified)} com e-mail confirmado`}
          />
          <Stat
            label="Novas contas"
            value={integer.format(metrics.users.new7)}
            hint={`nos últimos 7 dias · ${integer.format(metrics.users.new30)} em 30`}
          />
          <Stat
            label="Estudaram nos últimos 7 dias"
            value={integer.format(metrics.users.activeStudy7)}
            hint={`${integer.format(metrics.study.running)} sessão(ões) aberta(s) agora`}
          />
          <Stat
            label="Horas estudadas"
            value={hours.format(metrics.study.totalHours)}
            hint={`${hours.format(metrics.study.hours7)} h nos últimos 7 dias`}
          />
          <Stat
            label="Sessões concluídas"
            value={integer.format(metrics.study.totalSessions)}
            hint={`${integer.format(metrics.study.sessions7)} nos últimos 7 dias`}
          />
          <Stat
            label="Materiais publicados"
            value={integer.format(metrics.content.documentsApproved)}
            hint={`${integer.format(metrics.content.documentsPending)} pendente(s) · ${integer.format(metrics.content.documentsRemoved)} removido(s)`}
          />
          <Stat
            label="Posts no feed"
            value={integer.format(metrics.content.feedPostsTotal)}
            hint={`${integer.format(metrics.content.feedPosts7)} nos últimos 7 dias`}
          />
          <Stat
            label="Denúncias abertas"
            value={integer.format(metrics.content.openReports)}
            hint={`${metrics.users.admins} admin(s) · ${metrics.users.moderators} moderador(es)`}
          />
        </div>

        <div className="grid gap-3 lg:grid-cols-2">
          <DailyBars
            title={`Novas contas por dia (últimos ${METRIC_DAYS} dias)`}
            data={metrics.daily.map((item) => ({ day: item.day, value: item.signups }))}
            unit="conta(s)"
          />
          <DailyBars
            title={`Horas estudadas por dia (últimos ${METRIC_DAYS} dias)`}
            data={metrics.daily.map((item) => ({
              day: item.day,
              value: Math.round(item.studyHours * 10) / 10,
            }))}
            unit="h"
          />
        </div>
      </section>

      <section id="provas" className="scroll-mt-20 space-y-3" aria-labelledby="provas-enviadas">
        <div>
          <h2 id="provas-enviadas" className="text-base font-semibold text-ink-900">
            Provas anteriores enviadas
          </h2>
          <p className="text-xs text-ink-500">
            Mandadas pelos alunos em Biblioteca → Mandar prova anterior. Monte a prova com
            gabarito no site e marque como publicada; o recado aparece para o aluno.
          </p>
        </div>
        <AdminExamSubmissions
          filter={examStatus ?? "abertas"}
          counts={exams.counts}
          rows={exams.rows.map((row) => ({
            id: row.id,
            institution: row.institution,
            courseName: row.courseName,
            examLabel: row.examLabel,
            hasAnswerKey: row.hasAnswerKey,
            notes: row.notes,
            status: row.status,
            adminNote: row.adminNote,
            createdAt: row.createdAt.toISOString(),
            user: row.user,
            files: row.files,
          }))}
        />
      </section>

      <section className="space-y-3" aria-labelledby="aulas-gravadas">
        <div>
          <h2 id="aulas-gravadas" className="text-base font-semibold text-ink-900">
            Aulas gravadas
          </h2>
          <p className="mt-0.5 text-sm text-ink-500">
            Suba o vídeo no YouTube (de preferência como não listado) e cole o link aqui. Também dá
            para colar direto na página da aula.
          </p>
        </div>
        <AdminLessonVideos
          courses={lessonVideoCourseOptions()}
          videos={videos.map((video) => ({
            courseSlug: video.courseSlug,
            courseTitle: video.courseTitle,
            lessonSlug: video.lessonSlug,
            sectionId: video.sectionId,
            lessonTitle: video.lessonTitle,
            youtubeId: video.youtubeId,
            free: video.free,
            source: video.source,
            codeVideo: video.codeVideo,
            href:
              lessonPath(user.id, video.courseSlug, video.lessonSlug) +
              (video.sectionId ? `#${video.sectionId}` : ""),
          }))}
        />
      </section>

      <section className="space-y-3" aria-labelledby="contas">
        <h2 id="contas" className="text-base font-semibold text-ink-900">
          Contas
        </h2>
        <AdminUsers
          users={list.users}
          total={list.total}
          query={q}
          currentUserId={user.id}
        />
      </section>
    </div>
  );
}
