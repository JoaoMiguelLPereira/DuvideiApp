"use server";

import { revalidatePath } from "next/cache";
import { headers } from "next/headers";

import {
  coursePath,
  lessonPath,
  resolveCourseByToken,
  resolveLessonByToken,
} from "@/lib/content-paths";
import { clientIp, rateLimit } from "@/lib/rate-limit";
import { getCurrentUser } from "@/lib/session";
import { setLessonDone } from "@/server/lesson-progress";

/**
 * Marca (ou desmarca) uma aula como feita para quem está logado. Só aceita
 * tokens HMAC-SHA256 válidos para curso e aula do usuário atual.
 */
export async function setLessonDoneAction(
  courseToken: string,
  lessonToken: string,
  done: boolean,
): Promise<{ done: boolean } | { error: string }> {
  const user = await getCurrentUser();
  if (!user) return { error: "Entre na sua conta para salvar o progresso." };

  const ip = clientIp(await headers());
  const userLimit = rateLimit(`lesson-progress:user:${user.id}`, {
    limit: 60,
    windowMs: 60_000,
  });
  const ipLimit = rateLimit(`lesson-progress:ip:${ip}`, {
    limit: 120,
    windowMs: 60_000,
  });
  if (!userLimit.allowed || !ipLimit.allowed) {
    return { error: "Muitas ações seguidas. Aguarde alguns segundos e tente de novo." };
  }

  const course = resolveCourseByToken(user.id, courseToken);
  const lesson = course ? resolveLessonByToken(user.id, course, lessonToken) : undefined;
  if (!course || !lesson) {
    return { error: "Aula não encontrada." };
  }

  try {
    await setLessonDone(user.id, course.slug, lesson.slug, done === true);
  } catch (error) {
    console.error("[aulas/progresso]", error);
    return { error: "Não foi possível salvar agora. Tente de novo." };
  }

  revalidatePath(coursePath(user.id, course.slug));
  revalidatePath(lessonPath(user.id, course.slug, lesson.slug));
  return { done: done === true };
}
