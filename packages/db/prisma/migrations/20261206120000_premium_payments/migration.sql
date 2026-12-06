-- Pagamento do premium pelo Asaas.
CREATE TYPE "PremiumPaymentStatus" AS ENUM ('PENDING', 'PAID', 'CANCELED', 'REFUNDED');

ALTER TABLE "User" ADD COLUMN "asaasCustomerId" TEXT;
CREATE UNIQUE INDEX "User_asaasCustomerId_key" ON "User"("asaasCustomerId");

CREATE TABLE "PremiumPayment" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "asaasPaymentId" TEXT NOT NULL,
    "amountCents" INTEGER NOT NULL,
    "months" INTEGER NOT NULL,
    "status" "PremiumPaymentStatus" NOT NULL DEFAULT 'PENDING',
    "invoiceUrl" TEXT NOT NULL,
    "dueDate" TIMESTAMP(3) NOT NULL,
    "paidAt" TIMESTAMP(3),
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "PremiumPayment_pkey" PRIMARY KEY ("id")
);

CREATE UNIQUE INDEX "PremiumPayment_asaasPaymentId_key" ON "PremiumPayment"("asaasPaymentId");
CREATE INDEX "PremiumPayment_userId_status_idx" ON "PremiumPayment"("userId", "status");

ALTER TABLE "PremiumPayment" ADD CONSTRAINT "PremiumPayment_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;
