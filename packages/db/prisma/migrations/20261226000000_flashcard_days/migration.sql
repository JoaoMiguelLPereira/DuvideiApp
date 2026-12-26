-- CreateTable
CREATE TABLE "FlashcardDay" (
    "userId" TEXT NOT NULL,
    "day" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "FlashcardDay_pkey" PRIMARY KEY ("userId","day")
);

-- AddForeignKey
ALTER TABLE "FlashcardDay" ADD CONSTRAINT "FlashcardDay_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- Preenche com o que já existe: a última revisão de cada carta, no fuso da
-- pessoa (os dias de revisões anteriores não foram guardados)
INSERT INTO "FlashcardDay" ("userId", "day")
SELECT DISTINCT
    p."userId",
    to_char((p."reviewedAt" AT TIME ZONE 'UTC') AT TIME ZONE COALESCE(u."timezone", 'America/Sao_Paulo'), 'YYYY-MM-DD')
FROM "FlashcardProgress" p
JOIN "User" u ON u."id" = p."userId"
ON CONFLICT DO NOTHING;
