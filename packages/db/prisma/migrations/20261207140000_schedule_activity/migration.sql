-- Atividades fixas da semana fora das aulas (estágio, academia...).
CREATE TABLE "ScheduleActivity" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "term" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "weekday" INTEGER NOT NULL,
    "startTime" TEXT NOT NULL,
    "endTime" TEXT NOT NULL,
    "place" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "ScheduleActivity_pkey" PRIMARY KEY ("id")
);

CREATE INDEX "ScheduleActivity_userId_term_idx" ON "ScheduleActivity"("userId", "term");

ALTER TABLE "ScheduleActivity" ADD CONSTRAINT "ScheduleActivity_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;
