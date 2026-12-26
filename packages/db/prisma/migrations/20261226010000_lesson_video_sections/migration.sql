-- Vídeo por parte da aula: "" continua sendo o vídeo da aula inteira
ALTER TABLE "LessonVideo" ADD COLUMN "sectionId" TEXT NOT NULL DEFAULT '';

ALTER TABLE "LessonVideo" DROP CONSTRAINT "LessonVideo_pkey";
ALTER TABLE "LessonVideo" ADD CONSTRAINT "LessonVideo_pkey" PRIMARY KEY ("courseSlug", "lessonSlug", "sectionId");
