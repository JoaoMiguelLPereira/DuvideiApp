-- CreateEnum
CREATE TYPE "ExamSubmissionStatus" AS ENUM ('PENDING', 'IN_REVIEW', 'PUBLISHED', 'REJECTED');

-- CreateTable
CREATE TABLE "ExamSubmission" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "institution" TEXT NOT NULL,
    "courseName" TEXT NOT NULL,
    "courseSlug" TEXT,
    "examLabel" TEXT NOT NULL,
    "hasAnswerKey" BOOLEAN NOT NULL,
    "notes" TEXT,
    "files" JSONB NOT NULL,
    "status" "ExamSubmissionStatus" NOT NULL DEFAULT 'PENDING',
    "adminNote" TEXT,
    "reviewedById" TEXT,
    "reviewedAt" TIMESTAMP(3),
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "ExamSubmission_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "ExamSubmission_status_createdAt_idx" ON "ExamSubmission"("status", "createdAt");

-- CreateIndex
CREATE INDEX "ExamSubmission_userId_createdAt_idx" ON "ExamSubmission"("userId", "createdAt");

-- AddForeignKey
ALTER TABLE "ExamSubmission" ADD CONSTRAINT "ExamSubmission_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;
