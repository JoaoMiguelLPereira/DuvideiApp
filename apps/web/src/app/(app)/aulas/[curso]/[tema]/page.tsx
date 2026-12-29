import type { Metadata } from "next";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";

import { youtubeEmbedUrl, youtubeWatchUrl } from "@respondeaki/core";

import { FlashcardsCta } from "@/components/flashcards-cta";
import { LessonBlock } from "@/components/lesson-block";
import { LessonDoneButton } from "@/components/lesson-done-button";
import { LessonTutor } from "@/components/lesson-tutor";
import { LessonVideoForm } from "@/components/lesson-video-form";
import { MathText } from "@/components/math-text";
import { PremiumLock } from "@/components/premium-lock";
import { QuestionsPanel } from "@/components/questions-panel";
import { RateLimitNotice } from "@/components/rate-limit-notice";
import { ScrollToHash } from "@/components/scroll-to-hash";
import { Reveal, Solution } from "@/components/solution";
import { Badge, type BadgeVariant } from "@/components/ui/badge";
import { buttonClass } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { LEVELS } from "@/content/aulas/types";
import { findTopic } from "@/content/calculo-1";
import { lessonCardsOf } from "@/content/flashcards";
import {
  coursePath,
  exerciseTopicPath,
  flashcardsCoursePath,
  flashcardsLessonToken,
  lessonPath,
  resolveCourseByToken,
  resolveLessonByToken,
} from "@/lib/content-paths";
import { checkMaterialRateLimit } from "@/lib/material-guard";
import { getCurrentUser, isAdmin } from "@/lib/session";
import { isLessonDone } from "@/server/lesson-progress";
import { resolveLessonVideo, resolveSectionVideos } from "@/server/lesson-videos";
import { isPremium } from "@/server/premium";
import { loadQuestionsPanel } from "@/server/questions";
import { tutorEnabled } from "@/server/tutor";

type Params = Promise<{ curso: string; tema: string }>;

const levelVariant: BadgeVariant[] = ["success", "brand", "warning", "danger"];

async function load(userId: string, params: Params) {
  const { curso, tema } = await params;
  const course = resolveCourseByToken(userId, curso);
  const lesson = course
    ? resolveLessonByToken(userId, course, tema)
    : undefined;
  return course && lesson ? { course, lesson, curso, tema } : null;
}

export async function generateMetadata({
  params,
}: {
  params: Params;
}): Promise<Metadata> {
  const user = await getCurrentUser();
  if (!user) return { title: "Aula não encontrada" };
  const found = await load(user.id, params);
  return {
    title: found
      ? `${found.lesson.title} · ${found.course.title}`
      : "Aula não encontrada",
  };
}

export default async function AulaPage({ params }: { params: Params }) {
  const user = await getCurrentUser();
  if (!user) redirect("/entrar");

  const limit = await checkMaterialRateLimit(user.id);
  if (!limit.allowed) {
    return <RateLimitNotice retryAfterSeconds={limit.retryAfterSeconds} />;
  }

  const found = await load(user.id, params);
  if (!found) notFound();
  const { course, lesson, curso, tema } = found;

  const index = course.lessons.indexOf(lesson);
  const previous = course.lessons[index - 1];
  const next = course.lessons[index + 1];
  const more = lesson.moreTopics.flatMap((slug) => findTopic(slug) ?? []);
  const [done, video, sectionVideos, questions] = await Promise.all([
    isLessonDone(user.id, course.slug, lesson.slug),
    resolveLessonVideo(course.slug, lesson),
    resolveSectionVideos(course.slug, lesson),
    loadQuestionsPanel(user, { kind: "aula", curso, tema }),
  ]);
  const admin = isAdmin(user);
  const needsPremium =
    (video && !video.free) ||
    [...sectionVideos.values()].some((item) => !item.free);
  const premium = needsPremium ? await isPremium(user.id) : false;
  const canWatch = video ? video.free || premium : false;
  const lessonCards = lessonCardsOf(lesson);

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <ScrollToHash />
      {tutorEnabled() ? (
        <LessonTutor courseToken={curso} lessonToken={tema} lessonTitle={lesson.title} />
      ) : null}
      <div>
        <Link
          href={coursePath(user.id, course.slug)}
          prefetch={false}
          className="text-sm font-medium text-link-700 hover:underline"
        >
          ← {course.title}
        </Link>
        <h1 className="mt-2 text-2xl font-semibold tracking-tight text-ink-900">
          {lesson.title}
        </h1>
        <p className="mt-1 text-sm text-ink-500">{lesson.summary}</p>
      </div>

      {video ? (
        canWatch ? (
          <div className="aspect-video overflow-hidden rounded-2xl bg-black shadow-sm ring-1 ring-ink-200/70">
            <iframe
              src={youtubeEmbedUrl(video.youtubeId)}
              title={`Aula gravada: ${lesson.title}`}
              className="size-full"
              allow="accelerometer; encrypted-media; gyroscope; picture-in-picture; fullscreen"
              allowFullScreen
              loading="lazy"
              referrerPolicy="strict-origin-when-cross-origin"
            />
          </div>
        ) : (
          <PremiumLock title="Aula gravada no premium">
            Esta aula tem vídeo. Assine o premium para assistir junto do conteúdo.
          </PremiumLock>
        )
      ) : null}

      {admin ? (
        <details className="rounded-2xl border border-dashed border-ink-300 bg-surface px-4 py-3 text-sm open:pb-4">
          <summary className="cursor-pointer font-medium text-ink-700">
            {video ? "Trocar o vídeo desta aula" : "Adicionar vídeo do YouTube"}
            <span className="ml-2 text-xs font-normal text-ink-400">só admins veem isto</span>
          </summary>
          <div className="mt-3">
            <LessonVideoForm
              key={`${video?.source ?? "none"}/${video?.youtubeId ?? ""}`}
              courseSlug={course.slug}
              lessonSlug={lesson.slug}
              initialUrl={video?.source === "db" ? youtubeWatchUrl(video.youtubeId) : ""}
              initialFree={video?.source === "db" ? video.free : false}
              removable={video?.source === "db"}
              codeVideo={Boolean(lesson.video)}
            />
          </div>
        </details>
      ) : null}

      <Card>
        <CardContent className="grid gap-5 sm:grid-cols-2">
          <div>
            <h2 className="text-sm font-semibold text-ink-900">
              No fim desta aula você vai
            </h2>
            <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-ink-600 marker:text-ink-400">
              {lesson.goals.map((goal) => (
                <li key={goal}>
                  {goal.charAt(0).toLowerCase() + goal.slice(1)}
                </li>
              ))}
            </ul>
          </div>
          <nav aria-label="Partes da aula">
            <h2 className="text-sm font-semibold text-ink-900">Partes</h2>
            <ol className="mt-2 space-y-1 text-sm">
              {lesson.sections.map((section, position) => (
                <li key={section.id}>
                  <a
                    href={`#${section.id}`}
                    className="text-link-700 hover:underline"
                  >
                    {position + 1}. {section.title}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="#exercicios"
                  className="font-medium text-link-700 hover:underline"
                >
                  Ir para os exercícios
                </a>
              </li>
              <li>
                <a
                  href="#perguntas"
                  className="font-medium text-link-700 hover:underline"
                >
                  Perguntas
                  {questions.initialQuestions.length
                    ? ` (${questions.initialQuestions.length})`
                    : ""}
                </a>
              </li>
            </ol>
          </nav>
        </CardContent>
      </Card>

      {lesson.sections.map((section, position) => (
        <section key={section.id} id={section.id} className="scroll-mt-20">
          <Card>
            <CardContent className="space-y-4">
              <h2 className="text-lg font-semibold text-ink-900">
                {position + 1}. {section.title}
              </h2>
              <SectionVideo
                video={sectionVideos.get(section.id) ?? null}
                premium={premium}
                title={`${lesson.title} · ${position + 1}. ${section.title}`}
              />
              {admin ? (
                <details className="rounded-2xl border border-dashed border-ink-300 px-4 py-3 text-sm open:pb-4">
                  <summary className="cursor-pointer font-medium text-ink-700">
                    {sectionVideos.has(section.id)
                      ? "Trocar o vídeo desta parte"
                      : "Adicionar vídeo só desta parte"}
                    <span className="ml-2 text-xs font-normal text-ink-400">
                      só admins veem isto
                    </span>
                  </summary>
                  <div className="mt-3">
                    <LessonVideoForm
                      key={`${section.id}/${sectionVideos.get(section.id)?.youtubeId ?? ""}`}
                      courseSlug={course.slug}
                      lessonSlug={lesson.slug}
                      sectionId={section.id}
                      initialUrl={
                        sectionVideos.has(section.id)
                          ? youtubeWatchUrl(sectionVideos.get(section.id)!.youtubeId)
                          : ""
                      }
                      initialFree={sectionVideos.get(section.id)?.free ?? false}
                      removable={sectionVideos.has(section.id)}
                    />
                  </div>
                </details>
              ) : null}
              {section.blocks.map((block, blockIndex) => (
                <LessonBlock
                  key={blockIndex}
                  block={block}
                  id={`${section.id}-${blockIndex}`}
                />
              ))}
            </CardContent>
          </Card>
        </section>
      ))}

      <section id="exercicios" className="scroll-mt-20 space-y-6">
        <div>
          <h2 className="text-xl font-semibold tracking-tight text-ink-900">
            Exercícios
          </h2>
          <p className="mt-1 text-sm text-ink-500">
            Tente antes de abrir a dica. Os níveis sobem aos poucos.
          </p>
          <nav className="mt-3 flex flex-wrap gap-2" aria-label="Níveis">
            {LEVELS.map((level, position) =>
              lesson.exercises[position].length === 0 ? null : (
                <a
                  key={level.title}
                  href={`#nivel-${position + 1}`}
                  className={buttonClass("secondary", "sm")}
                >
                  {position + 1}. {level.title}
                </a>
              ),
            )}
          </nav>
        </div>

        {LEVELS.map((level, position) => {
          // aulas montadas a partir de outras podem não ter todos os níveis
          if (lesson.exercises[position].length === 0) return null;
          const before = lesson.exercises
            .slice(0, position)
            .reduce((total, group) => total + group.length, 0);

          return (
            <div
              key={level.title}
              id={`nivel-${position + 1}`}
              className="scroll-mt-20 space-y-4"
            >
              <div>
                <h3 className="text-base font-semibold text-ink-900">
                  Nível {position + 1}: {level.title}
                </h3>
                <p className="text-sm text-ink-500">{level.summary}</p>
              </div>

              {lesson.exercises[position].map((exercise, exerciseIndex) => (
                <Card key={exerciseIndex}>
                  <CardContent>
                    <div className="flex items-center justify-between gap-3">
                      <h4 className="text-sm font-semibold text-ink-900">
                        Exercício {before + exerciseIndex + 1}
                      </h4>
                      <Badge variant={levelVariant[position]}>
                        {level.title}
                      </Badge>
                    </div>
                    <div className="mt-3 overflow-x-auto overflow-y-hidden py-1 text-base leading-relaxed text-ink-800">
                      <MathText>{exercise.statement}</MathText>
                    </div>
                    <Reveal show="Ver uma dica" hide="Esconder a dica">
                      <div className="mt-2 overflow-x-auto overflow-y-hidden rounded-xl bg-brand-50 px-4 py-3 text-sm text-ink-800">
                        <MathText>{exercise.hint}</MathText>
                      </div>
                    </Reveal>
                    <Reveal show="Ver a resolução" hide="Esconder a resolução">
                      <Solution
                        steps={exercise.steps}
                        answer={exercise.answer}
                        understand={exercise.understand}
                        pitfalls={exercise.pitfalls}
                        takeaway={exercise.takeaway}
                      />
                    </Reveal>
                  </CardContent>
                </Card>
              ))}
            </div>
          );
        })}
      </section>

      <QuestionsPanel {...questions} />

      {more.length > 0 ? (
        <Card>
          <CardContent>
            <h2 className="text-sm font-semibold text-ink-900">
              Quer praticar mais?
            </h2>
            <ul className="mt-2 flex flex-wrap gap-2">
              {more.map((topic) => (
                <li key={topic.slug}>
                  <Link
                    href={exerciseTopicPath(user.id, topic.slug)}
                    prefetch={false}
                    className={buttonClass("secondary", "sm")}
                  >
                    {topic.title}: {topic.exercises.length} questões
                  </Link>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      ) : null}

      <Card>
        <CardContent>
          <LessonDoneButton
            courseToken={curso}
            lessonToken={tema}
            initialDone={done}
          />
        </CardContent>
      </Card>

      {lessonCards.length > 0 ? (
        <FlashcardsCta
          href={`${flashcardsCoursePath(user.id, course.slug)}/estudar?aula=${flashcardsLessonToken(user.id, course.slug, lesson.slug)}`}
          title="Fixe com os flashcards"
          text={`${lessonCards.length} ${lessonCards.length === 1 ? "cartão" : "cartões"} desta aula para você não esquecer.`}
          action="Estudar cartões"
          compact
        />
      ) : null}

      <nav
        className="flex flex-col gap-2 sm:flex-row sm:flex-wrap sm:justify-between"
        aria-label="Aulas"
      >
        {previous ? (
          <Link
            href={lessonPath(user.id, course.slug, previous.slug)}
            prefetch={false}
            className={buttonClass(
              "secondary",
              "sm",
              "h-auto min-h-10 w-full whitespace-normal py-2 text-center sm:w-auto",
            )}
          >
            ← {previous.title}
          </Link>
        ) : (
          <span className="hidden sm:block" />
        )}
        {next ? (
          <Link
            href={lessonPath(user.id, course.slug, next.slug)}
            prefetch={false}
            className={buttonClass(
              "primary",
              "sm",
              "h-auto min-h-10 w-full whitespace-normal py-2 text-center sm:w-auto",
            )}
          >
            Próxima aula: {next.title} →
          </Link>
        ) : null}
      </nav>
    </div>
  );
}

/** Vídeo de uma parte da aula, no começo dela (ou o aviso do premium). */
function SectionVideo({
  video,
  premium,
  title,
}: {
  video: { youtubeId: string; free: boolean } | null;
  premium: boolean;
  title: string;
}) {
  if (!video) return null;
  if (!video.free && !premium) {
    return (
      <PremiumLock title="Vídeo desta parte no premium">
        Esta parte tem vídeo. Assine o premium para assistir.
      </PremiumLock>
    );
  }
  return (
    <div className="aspect-video overflow-hidden rounded-2xl bg-black ring-1 ring-ink-200/70">
      <iframe
        src={youtubeEmbedUrl(video.youtubeId)}
        title={`Aula gravada: ${title}`}
        className="size-full"
        allow="accelerometer; encrypted-media; gyroscope; picture-in-picture; fullscreen"
        allowFullScreen
        loading="lazy"
        referrerPolicy="strict-origin-when-cross-origin"
      />
    </div>
  );
}
