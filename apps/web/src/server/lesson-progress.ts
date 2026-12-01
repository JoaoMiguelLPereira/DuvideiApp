import { prisma } from "@respondeaki/db";

/** Slugs das aulas do curso que a pessoa marcou como feitas. */
export async function getCompletedLessons(
  userId: string,
  courseSlug: string,
): Promise<Set<string>> {
  const rows = await prisma.lessonProgress.findMany({
    where: { userId, courseSlug },
    select: { lessonSlug: true },
  });
  return new Set(rows.map((row) => row.lessonSlug));
}

export async function isLessonDone(
  userId: string,
  courseSlug: string,
  lessonSlug: string,
): Promise<boolean> {
  const row = await prisma.lessonProgress.findUnique({
    where: { userId_courseSlug_lessonSlug: { userId, courseSlug, lessonSlug } },
    select: { lessonSlug: true },
  });
  return row !== null;
}

/** Marca ou desmarca; repetir o mesmo pedido não muda nada. */
export async function setLessonDone(
  userId: string,
  courseSlug: string,
  lessonSlug: string,
  done: boolean,
): Promise<void> {
  const key = { userId, courseSlug, lessonSlug };
  if (done) {
    await prisma.lessonProgress.upsert({
      where: { userId_courseSlug_lessonSlug: key },
      update: {},
      create: key,
    });
  } else {
    await prisma.lessonProgress.deleteMany({ where: key });
  }
}
