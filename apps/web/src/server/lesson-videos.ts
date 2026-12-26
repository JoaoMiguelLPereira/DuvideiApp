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

/** Vídeo da aula inteira (o que fica no topo da página). */
export async function resolveLessonVideo(
  courseSlug: string,
  lesson: Lesson,
): Promise<LessonVideo | null> {
  const row = await prisma.lessonVideo.findUnique({
    where: {
      courseSlug_lessonSlug_sectionId: {
        courseSlug,
        lessonSlug: lesson.slug,
        sectionId: "",
      },
    },
    select: { youtubeId: true, free: true },
  });
  return row ? { ...row, source: "db" } : fromCode(lesson);
}

/** Vídeos das partes da aula, por id da seção. */
export async function resolveSectionVideos(
  courseSlug: string,
  lesson: Lesson,
): Promise<Map<string, LessonVideo>> {
  const ids = new Set(lesson.sections.map((section) => section.id));
  const rows = await prisma.lessonVideo.findMany({
    where: { courseSlug, lessonSlug: lesson.slug, sectionId: { not: "" } },
    select: { sectionId: true, youtubeId: true, free: true },
  });
  return new Map(
    rows
      .filter((row) => ids.has(row.sectionId))
      .map((row) => [
        row.sectionId,
        { youtubeId: row.youtubeId, free: row.free, source: "db" as const },
      ]),
  );
}

const dbVideos = cache(() =>
  prisma.lessonVideo.findMany({
    select: {
      courseSlug: true,
      lessonSlug: true,
      sectionId: true,
      youtubeId: true,
      free: true,
      updatedAt: true,
    },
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
  /** "" = a aula inteira */
  sectionId: string;
  lessonTitle: string;
  /** a aula também tem vídeo no código */
  codeVideo: boolean;
  updatedAt: Date | null;
};

/** Todos os vídeos do site, na ordem das matérias, das aulas e das partes. */
export async function listLessonVideos(): Promise<AdminLessonVideo[]> {
  const rows = await dbVideos();
  const byKey = new Map(
    rows.map((row) => [`${row.courseSlug}\0${row.lessonSlug}\0${row.sectionId}`, row]),
  );
  const list: AdminLessonVideo[] = [];
  for (const course of courses) {
    const courseTitle = courseLabel(course.title, course.institution);
    for (const lesson of course.lessons) {
      const row = byKey.get(`${course.slug}\0${lesson.slug}\0`);
      const video: LessonVideo | null = row
        ? { youtubeId: row.youtubeId, free: row.free, source: "db" }
        : fromCode(lesson);
      if (video) {
        list.push({
          ...video,
          courseSlug: course.slug,
          courseTitle,
          lessonSlug: lesson.slug,
          sectionId: "",
          lessonTitle: lesson.title,
          codeVideo: fromCode(lesson) !== null,
          updatedAt: row?.updatedAt ?? null,
        });
      }
      lesson.sections.forEach((section, position) => {
        const part = byKey.get(`${course.slug}\0${lesson.slug}\0${section.id}`);
        if (!part) return;
        list.push({
          youtubeId: part.youtubeId,
          free: part.free,
          source: "db",
          courseSlug: course.slug,
          courseTitle,
          lessonSlug: lesson.slug,
          sectionId: section.id,
          lessonTitle: `${lesson.title} · ${position + 1}. ${section.title}`,
          codeVideo: false,
          updatedAt: part.updatedAt,
        });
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
  lessons: {
    slug: string;
    title: string;
    /** partes da aula, para pôr um vídeo em cada */
    sections: { id: string; title: string }[];
  }[];
};

/** Matérias e aulas para o seletor do painel admin. */
export function lessonVideoCourseOptions(): CourseOption[] {
  return courses.map((course) => ({
    slug: course.slug,
    title: courseLabel(course.title, course.institution),
    lessons: course.lessons.map((lesson) => ({
      slug: lesson.slug,
      title: lesson.title,
      sections: lesson.sections.map((section) => ({
        id: section.id,
        title: section.title,
      })),
    })),
  }));
}

function assertLesson(courseSlug: string, lessonSlug: string, sectionId: string) {
  const lesson = findCourse(courseSlug)?.lessons.find((item) => item.slug === lessonSlug);
  if (!lesson) throw new HttpError("Aula não encontrada.", 404);
  if (sectionId && !lesson.sections.some((section) => section.id === sectionId)) {
    throw new HttpError("Parte da aula não encontrada.", 404);
  }
}

export async function setLessonVideo(
  adminId: string,
  input: {
    courseSlug: string;
    lessonSlug: string;
    sectionId: string;
    url: string;
    free: boolean;
  },
): Promise<{ youtubeId: string }> {
  assertLesson(input.courseSlug, input.lessonSlug, input.sectionId);
  const youtubeId = parseYouTubeId(input.url);
  if (!youtubeId) throw new HttpError("Link do YouTube inválido.");

  const key = {
    courseSlug: input.courseSlug,
    lessonSlug: input.lessonSlug,
    sectionId: input.sectionId,
  };
  const data = { youtubeId, free: input.free, updatedById: adminId };
  await prisma.lessonVideo.upsert({
    where: { courseSlug_lessonSlug_sectionId: key },
    update: data,
    create: { ...key, ...data },
  });
  return { youtubeId };
}

/**
 * Tira o vídeo posto pelo site (da aula inteira ou de uma parte). Se a aula
 * tiver vídeo no código, ele volta a valer.
 */
export async function removeLessonVideo(
  courseSlug: string,
  lessonSlug: string,
  sectionId: string,
): Promise<void> {
  assertLesson(courseSlug, lessonSlug, sectionId);
  await prisma.lessonVideo.deleteMany({ where: { courseSlug, lessonSlug, sectionId } });
}
