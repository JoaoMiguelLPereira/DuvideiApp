"use server";

import { revalidatePath } from "next/cache";

import { findCourse } from "@/content/aulas";
import { getCurrentUser } from "@/lib/session";
import { setLessonDone } from "@/server/lesson-progress";

/**
 * Marca (ou desmarca) uma aula como feita para quem está logado. Só aceita
 * curso e aula que existem no conteúdo.
 */
export async function setLessonDoneAction(
  courseSlug: string,
  lessonSlug: string,
  done: boolean,
): Promise<{ done: boolean } | { error: string }> {
  const user = await getCurrentUser();
  if (!user) return { error: "Entre na sua conta para salvar o progresso." };

  const course = findCourse(courseSlug);
  if (!course?.lessons.some((lesson) => lesson.slug === lessonSlug)) {
    return { error: "Aula não encontrada." };
  }

  try {
    await setLessonDone(user.id, courseSlug, lessonSlug, done === true);
  } catch (error) {
    console.error("[aulas/progresso]", error);
    return { error: "Não foi possível salvar agora. Tente de novo." };
  }

  revalidatePath(`/aulas/${courseSlug}`);
  return { done: done === true };
}
