import { lessonVideoKeySchema, lessonVideoSchema } from "@respondeaki/core";

import { apiRoute, HttpError } from "@/lib/api-route";
import { isAdmin } from "@/lib/session";
import { removeLessonVideo, setLessonVideo } from "@/server/lesson-videos";

const limit = { limit: 60, windowMs: 60_000 };

/** Põe ou troca o vídeo do YouTube de uma aula. Só admins. */
export async function PUT(request: Request) {
  return apiRoute(request, { scope: "admin-lesson-videos", schema: lessonVideoSchema, limit }, async (user, body) => {
    if (!isAdmin(user)) throw new HttpError("Sem permissão.", 403);
    return setLessonVideo(user.id, body);
  });
}

/** Tira o vídeo posto pelo site (o do código, se houver, volta a valer). */
export async function DELETE(request: Request) {
  return apiRoute(request, { scope: "admin-lesson-videos", schema: lessonVideoKeySchema, limit }, async (user, body) => {
    if (!isAdmin(user)) throw new HttpError("Sem permissão.", 403);
    await removeLessonVideo(body.courseSlug, body.lessonSlug, body.sectionId);
  });
}
