-- Pendências da equipe no painel de moderação.
CREATE TABLE "ModerationTask" (
    "id" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "notes" TEXT,
    "createdById" TEXT,
    "doneAt" TIMESTAMP(3),
    "doneById" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "ModerationTask_pkey" PRIMARY KEY ("id")
);

CREATE INDEX "ModerationTask_doneAt_createdAt_idx" ON "ModerationTask"("doneAt", "createdAt");

ALTER TABLE "ModerationTask" ADD CONSTRAINT "ModerationTask_createdById_fkey" FOREIGN KEY ("createdById") REFERENCES "User"("id") ON DELETE SET NULL ON UPDATE CASCADE;

ALTER TABLE "ModerationTask" ADD CONSTRAINT "ModerationTask_doneById_fkey" FOREIGN KEY ("doneById") REFERENCES "User"("id") ON DELETE SET NULL ON UPDATE CASCADE;
