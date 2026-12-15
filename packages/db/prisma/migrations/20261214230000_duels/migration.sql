-- Duelos de questões pelo chat
ALTER TYPE "MessageKind" ADD VALUE 'DUEL';

CREATE TYPE "DuelStatus" AS ENUM ('PENDING', 'ACTIVE', 'FINISHED', 'DECLINED', 'EXPIRED', 'CANCELED');

CREATE TABLE "Duel" (
    "id" TEXT NOT NULL,
    "challengerId" TEXT NOT NULL,
    "opponentId" TEXT NOT NULL,
    "courseSlug" TEXT NOT NULL,
    "secondsPerQuestion" INTEGER NOT NULL,
    "status" "DuelStatus" NOT NULL DEFAULT 'PENDING',
    "challengerScore" INTEGER NOT NULL DEFAULT 0,
    "opponentScore" INTEGER NOT NULL DEFAULT 0,
    "winnerId" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "expiresAt" TIMESTAMP(3) NOT NULL,
    "startedAt" TIMESTAMP(3),
    "finishedAt" TIMESTAMP(3),

    CONSTRAINT "Duel_pkey" PRIMARY KEY ("id")
);

CREATE TABLE "DuelRound" (
    "duelId" TEXT NOT NULL,
    "number" INTEGER NOT NULL,
    "questionKey" TEXT NOT NULL,
    "startedAt" TIMESTAMP(3) NOT NULL,
    "deadline" TIMESTAMP(3) NOT NULL,
    "challengerAnswer" INTEGER,
    "challengerAnsweredAt" TIMESTAMP(3),
    "opponentAnswer" INTEGER,
    "opponentAnsweredAt" TIMESTAMP(3),
    "closedAt" TIMESTAMP(3),

    CONSTRAINT "DuelRound_pkey" PRIMARY KEY ("duelId","number")
);

ALTER TABLE "Message" ADD COLUMN "duelId" TEXT;
CREATE UNIQUE INDEX "Message_duelId_key" ON "Message"("duelId");

CREATE INDEX "Duel_challengerId_opponentId_status_idx" ON "Duel"("challengerId", "opponentId", "status");
CREATE INDEX "Duel_opponentId_challengerId_status_idx" ON "Duel"("opponentId", "challengerId", "status");

ALTER TABLE "Duel" ADD CONSTRAINT "Duel_challengerId_fkey" FOREIGN KEY ("challengerId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;
ALTER TABLE "Duel" ADD CONSTRAINT "Duel_opponentId_fkey" FOREIGN KEY ("opponentId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;
ALTER TABLE "DuelRound" ADD CONSTRAINT "DuelRound_duelId_fkey" FOREIGN KEY ("duelId") REFERENCES "Duel"("id") ON DELETE CASCADE ON UPDATE CASCADE;
ALTER TABLE "Message" ADD CONSTRAINT "Message_duelId_fkey" FOREIGN KEY ("duelId") REFERENCES "Duel"("id") ON DELETE SET NULL ON UPDATE CASCADE;
