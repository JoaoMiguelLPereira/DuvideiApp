-- CreateEnum
CREATE TYPE "ProfileHighlightKind" AS ENUM ('RESEARCH', 'PROJECT', 'WORK', 'EXTENSION', 'OTHER');

-- CreateTable: fotos fixadas no perfil
CREATE TABLE "ProfileHighlight" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "kind" "ProfileHighlightKind" NOT NULL DEFAULT 'OTHER',
    "caption" TEXT,
    "contentType" TEXT NOT NULL,
    "bytes" BYTEA NOT NULL,
    "width" INTEGER NOT NULL,
    "height" INTEGER NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "ProfileHighlight_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "ProfileHighlight_userId_createdAt_idx" ON "ProfileHighlight"("userId", "createdAt");

-- AddForeignKey
ALTER TABLE "ProfileHighlight" ADD CONSTRAINT "ProfileHighlight_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;
