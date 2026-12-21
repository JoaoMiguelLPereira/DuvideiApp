-- AlterTable
ALTER TABLE "Message" ADD COLUMN "senderReaction" TEXT,
ADD COLUMN "recipientReaction" TEXT,
ADD COLUMN "reactedAt" TIMESTAMP(3);

-- CreateIndex
CREATE INDEX "Message_conversationId_reactedAt_idx" ON "Message"("conversationId", "reactedAt");
