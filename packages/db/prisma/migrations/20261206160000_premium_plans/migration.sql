-- Planos do premium: mensal (assinatura de 12 meses), avulso e anual.
CREATE TYPE "PremiumPlan" AS ENUM ('MONTHLY', 'SINGLE', 'YEARLY');
CREATE TYPE "PremiumSubscriptionStatus" AS ENUM ('ACTIVE', 'FINISHED', 'CANCELED');

CREATE TABLE "PremiumSubscription" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "asaasSubscriptionId" TEXT NOT NULL,
    "amountCents" INTEGER NOT NULL,
    "totalPayments" INTEGER NOT NULL,
    "status" "PremiumSubscriptionStatus" NOT NULL DEFAULT 'ACTIVE',
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "PremiumSubscription_pkey" PRIMARY KEY ("id")
);

CREATE UNIQUE INDEX "PremiumSubscription_asaasSubscriptionId_key" ON "PremiumSubscription"("asaasSubscriptionId");
CREATE INDEX "PremiumSubscription_userId_status_idx" ON "PremiumSubscription"("userId", "status");
ALTER TABLE "PremiumSubscription" ADD CONSTRAINT "PremiumSubscription_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- cobranças antigas eram todas avulsas
ALTER TABLE "PremiumPayment" ADD COLUMN "plan" "PremiumPlan" NOT NULL DEFAULT 'SINGLE';
ALTER TABLE "PremiumPayment" ALTER COLUMN "plan" DROP DEFAULT;
ALTER TABLE "PremiumPayment" ADD COLUMN "subscriptionId" TEXT;
CREATE INDEX "PremiumPayment_subscriptionId_idx" ON "PremiumPayment"("subscriptionId");
ALTER TABLE "PremiumPayment" ADD CONSTRAINT "PremiumPayment_subscriptionId_fkey" FOREIGN KEY ("subscriptionId") REFERENCES "PremiumSubscription"("id") ON DELETE SET NULL ON UPDATE CASCADE;
