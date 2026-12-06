"use client";

import Link from "next/link";
import { useState } from "react";

import { youtubeWatchUrl } from "@respondeaki/core";

import { LessonVideoForm } from "@/components/lesson-video-form";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Label, Select } from "@/components/ui/form";
import type { CourseOption } from "@/server/lesson-videos";

export type AdminVideoRow = {
  courseSlug: string;
  courseTitle: string;
  lessonSlug: string;
  lessonTitle: string;
  youtubeId: string;
  free: boolean;
  source: "db" | "code";
  /** a aula também tem vídeo no código */
  codeVideo: boolean;
  /** link da aula para quem está vendo (os links do site são por pessoa) */
  href: string;
};

/** Painel "Aulas gravadas": escolher matéria e aula, colar o link e ver os vídeos postos. */
export function AdminLessonVideos({
  courses,
  videos,
}: {
  courses: CourseOption[];
  videos: AdminVideoRow[];
}) {
  const [courseSlug, setCourseSlug] = useState(courses[0]?.slug ?? "");
  const course = courses.find((item) => item.slug === courseSlug);
  const [lessonSlug, setLessonSlug] = useState(course?.lessons[0]?.slug ?? "");
  const current = videos.find(
    (video) => video.courseSlug === courseSlug && video.lessonSlug === lessonSlug,
  );

  function pick(row: AdminVideoRow) {
    setCourseSlug(row.courseSlug);
    setLessonSlug(row.lessonSlug);
  }

  return (
    <div className="grid gap-3 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
      <Card>
        <CardContent className="space-y-3 py-4">
          <div>
            <Label htmlFor="video-curso">Matéria</Label>
            <Select
              id="video-curso"
              value={courseSlug}
              onChange={(event) => {
                const next = courses.find((item) => item.slug === event.target.value);
                setCourseSlug(event.target.value);
                setLessonSlug(next?.lessons[0]?.slug ?? "");
              }}
            >
              {courses.map((item) => (
                <option key={item.slug} value={item.slug}>
                  {item.title}
                </option>
              ))}
            </Select>
          </div>
          <div>
            <Label htmlFor="video-aula">Aula</Label>
            <Select
              id="video-aula"
              value={lessonSlug}
              onChange={(event) => setLessonSlug(event.target.value)}
            >
              {course?.lessons.map((lesson, position) => {
                const has = videos.some(
                  (video) => video.courseSlug === courseSlug && video.lessonSlug === lesson.slug,
                );
                return (
                  <option key={lesson.slug} value={lesson.slug}>
                    {position + 1}. {lesson.title}
                    {has ? " 🎬" : ""}
                  </option>
                );
              })}
            </Select>
          </div>
          {courseSlug && lessonSlug ? (
            <LessonVideoForm
              key={`${courseSlug}/${lessonSlug}/${current?.source ?? "none"}`}
              courseSlug={courseSlug}
              lessonSlug={lessonSlug}
              initialUrl={current?.source === "db" ? youtubeWatchUrl(current.youtubeId) : ""}
              initialFree={current?.source === "db" ? current.free : false}
              removable={current?.source === "db"}
              codeVideo={current?.codeVideo}
            />
          ) : null}
        </CardContent>
      </Card>

      <Card>
        <CardContent className="py-4">
          <h3 className="text-sm font-semibold text-ink-900">
            Aulas com vídeo ({videos.length})
          </h3>
          {videos.length === 0 ? (
            <p className="mt-2 text-sm text-ink-500">
              Nenhuma ainda. Escolha uma aula ao lado e cole o link do YouTube.
            </p>
          ) : (
            <ul className="mt-2 divide-y divide-ink-100">
              {videos.map((video) => (
                <li
                  key={`${video.courseSlug}/${video.lessonSlug}`}
                  className="flex flex-wrap items-center gap-x-3 gap-y-1 py-2 text-sm"
                >
                  <div className="min-w-0 flex-1">
                    <p className="truncate font-medium text-ink-900">{video.lessonTitle}</p>
                    <p className="truncate text-xs text-ink-500">{video.courseTitle}</p>
                  </div>
                  {video.free ? <Badge variant="success">Para todos</Badge> : <Badge>Premium</Badge>}
                  {video.source === "code" ? <Badge variant="warning">No código</Badge> : null}
                  <a
                    href={youtubeWatchUrl(video.youtubeId)}
                    target="_blank"
                    rel="noreferrer"
                    className="text-link-700 hover:underline"
                  >
                    YouTube
                  </a>
                  <Link href={video.href} className="text-link-700 hover:underline">
                    Aula
                  </Link>
                  <button
                    type="button"
                    onClick={() => pick(video)}
                    className="text-link-700 hover:underline"
                  >
                    Editar
                  </button>
                </li>
              ))}
            </ul>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
