-- Perguntas nas aulas/exercícios e pontos para o cargo decorativo
ALTER TABLE "User" ADD COLUMN "points" INTEGER NOT NULL DEFAULT 0;

ALTER TABLE "Post" ADD COLUMN "contextKey" TEXT;
ALTER TABLE "Post" ADD COLUMN "exerciseRef" INTEGER;

CREATE INDEX "Post_contextKey_createdAt_idx" ON "Post"("contextKey", "createdAt");
CREATE INDEX "Answer_authorId_idx" ON "Answer"("authorId");
