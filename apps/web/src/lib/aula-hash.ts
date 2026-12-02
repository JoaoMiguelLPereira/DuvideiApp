import { createHash } from "node:crypto";

import { courses, type Course } from "@/content/aulas";
import type { Lesson } from "@/content/aulas/types";
import { examsOf, type Exam } from "@/content/provas";

export function hashSlug(slug: string): string {
  return createHash("sha256").update(slug).digest("hex");
}

export function findCourseByHash(hash: string): Course | undefined {
  return courses.find((course) => hashSlug(course.slug) === hash);
}

export function findLessonByHash(course: Course, hash: string): Lesson | undefined {
  return course.lessons.find((lesson) => hashSlug(lesson.slug) === hash);
}

export function findExamByHash(course: Course, hash: string): Exam | undefined {
  return examsOf(course.slug).find((exam) => hashSlug(exam.slug) === hash);
}

export function coursePath(course: Course): string {
  return `/aulas/${hashSlug(course.slug)}`;
}

export function lessonPath(course: Course, lesson: Lesson): string {
  return `${coursePath(course)}/${hashSlug(lesson.slug)}`;
}

export function examsPath(course: Course): string {
  return `${coursePath(course)}/provas`;
}

export function examPath(course: Course, exam: Exam): string {
  return `${examsPath(course)}/${hashSlug(exam.slug)}`;
}
