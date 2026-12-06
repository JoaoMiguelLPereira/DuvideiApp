-- Vídeo do YouTube de cada aula, posto pelos admins.
CREATE TABLE "LessonVideo" (
    "courseSlug" TEXT NOT NULL,
    "lessonSlug" TEXT NOT NULL,
    "youtubeId" TEXT NOT NULL,
    "free" BOOLEAN NOT NULL DEFAULT false,
    "updatedById" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "LessonVideo_pkey" PRIMARY KEY ("courseSlug","lessonSlug")
);

ALTER TABLE "LessonVideo" ADD CONSTRAINT "LessonVideo_updatedById_fkey" FOREIGN KEY ("updatedById") REFERENCES "User"("id") ON DELETE SET NULL ON UPDATE CASCADE;
