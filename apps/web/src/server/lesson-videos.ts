import { cache } from "react";

import { parseYouTubeId } from "@respondeaki/core";
import { prisma } from "@respondeaki/db";

import { courses, findCourse, findInstitution } from "@/content/aulas";
import type { Lesson } from "@/content/aulas/types";
import { HttpError } from "@/lib/api-route";

/**
 * Vídeos das aulas: o admin põe pelo site (tabela LessonVideo) ou alguém
 * escreve no campo `video` do código da aula. O do banco tem prioridade.
 */
export type LessonVideo = {
  youtubeId: string;
  /** liberado para quem não é premium */
  free: boolean;
  source: "db" | "code";
};

function fromCode(lesson: Lesson): LessonVideo | null {
  const youtubeId = lesson.video ? parseYouTubeId(lesson.video) : null;
  return youtubeId ? { youtubeId, free: false, source: "code" } : null;
}

export async function resolveLessonVideo(
  courseSlug: string,
  lesson: Lesson,
): Promise<LessonVideo | null> {
  const row = await prisma.lessonVideo.findUnique({
    where: { courseSlug_lessonSlug: { courseSlug, lessonSlug: lesson.slug } },
    select: { youtubeId: true, free: true },
  });
  return row ? { ...row, source: "db" } : fromCode(lesson);
}

const dbVideos = cache(() =>
  prisma.lessonVideo.findMany({
    select: { courseSlug: true, lessonSlug: true, youtubeId: true, free: true, updatedAt: true },
  }),
);

/** Slugs das aulas da matéria que têm vídeo (para o selo na lista de aulas). */
export async function lessonsWithVideo(courseSlug: string): Promise<Set<string>> {
  const course = findCourse(courseSlug);
  if (!course) return new Set();
  const rows = (await dbVideos()).filter((row) => row.courseSlug === courseSlug);
  const slugs = new Set(rows.map((row) => row.lessonSlug));
  for (const lesson of course.lessons) if (fromCode(lesson)) slugs.add(lesson.slug);
  return slugs;
}

export type AdminLessonVideo = LessonVideo & {
  courseSlug: string;
  courseTitle: string;
  lessonSlug: string;
  lessonTitle: string;
  /** a aula também tem vídeo no código */
  codeVideo: boolean;
  updatedAt: Date | null;
};

/** Todos os vídeos do site, na ordem das matérias e das aulas. */
export async function listLessonVideos(): Promise<AdminLessonVideo[]> {
  const rows = await dbVideos();
  const byKey = new Map(rows.map((row) => [`${row.courseSlug}\0${row.lessonSlug}`, row]));
  const list: AdminLessonVideo[] = [];
  for (const course of courses) {
    for (const lesson of course.lessons) {
      const row = byKey.get(`${course.slug}\0${lesson.slug}`);
      const video: LessonVideo | null = row
        ? { youtubeId: row.youtubeId, free: row.free, source: "db" }
        : fromCode(lesson);
      if (!video) continue;
      list.push({
        ...video,
        courseSlug: course.slug,
        courseTitle: courseLabel(course.title, course.institution),
        lessonSlug: lesson.slug,
        lessonTitle: lesson.title,
        codeVideo: fromCode(lesson) !== null,
        updatedAt: row?.updatedAt ?? null,
      });
    }
  }
  return list;
}

function courseLabel(title: string, institution?: string): string {
  const name = findInstitution(institution)?.short;
  return name ? `${title} (${name})` : title;
}

export type CourseOption = {
  slug: string;
  title: string;
  lessons: { slug: string; title: string }[];
};

/** Matérias e aulas para o seletor do painel admin. */
export function lessonVideoCourseOptions(): CourseOption[] {
  return courses.map((course) => ({
    slug: course.slug,
    title: courseLabel(course.title, course.institution),
    lessons: course.lessons.map((lesson) => ({ slug: lesson.slug, title: lesson.title })),
  }));
}

function assertLesson(courseSlug: string, lessonSlug: string) {
  const course = findCourse(courseSlug);
  if (!course?.lessons.some((lesson) => lesson.slug === lessonSlug)) {
    throw new HttpError("Aula não encontrada.", 404);
  }
}

export async function setLessonVideo(
  adminId: string,
  input: { courseSlug: string; lessonSlug: string; url: string; free: boolean },
): Promise<{ youtubeId: string }> {
  assertLesson(input.courseSlug, input.lessonSlug);
  const youtubeId = parseYouTubeId(input.url);
  if (!youtubeId) throw new HttpError("Link do YouTube inválido.");

  const key = { courseSlug: input.courseSlug, lessonSlug: input.lessonSlug };
  const data = { youtubeId, free: input.free, updatedById: adminId };
  await prisma.lessonVideo.upsert({
    where: { courseSlug_lessonSlug: key },
    update: data,
    create: { ...key, ...data },
  });
  return { youtubeId };
}

/** Tira o vídeo posto pelo site. Se a aula tiver vídeo no código, ele volta a valer. */
export async function removeLessonVideo(courseSlug: string, lessonSlug: string): Promise<void> {
  assertLesson(courseSlug, lessonSlug);
  await prisma.lessonVideo.deleteMany({ where: { courseSlug, lessonSlug } });
}
