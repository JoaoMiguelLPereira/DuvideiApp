-- CreateTable
CREATE TABLE "ClassSlot" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "term" TEXT NOT NULL,
    "subjectId" TEXT NOT NULL,
    "weekday" INTEGER NOT NULL,
    "startTime" TEXT NOT NULL,
    "endTime" TEXT NOT NULL,
    "room" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "ClassSlot_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "ClassSlot_userId_term_idx" ON "ClassSlot"("userId", "term");

-- AddForeignKey
ALTER TABLE "ClassSlot" ADD CONSTRAINT "ClassSlot_userId_term_subjectId_fkey" FOREIGN KEY ("userId", "term", "subjectId") REFERENCES "Enrollment"("userId", "term", "subjectId") ON DELETE CASCADE ON UPDATE CASCADE;

