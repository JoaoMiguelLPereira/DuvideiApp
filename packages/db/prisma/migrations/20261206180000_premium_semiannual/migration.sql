-- Plano semestral: assinatura com 6 mensalidades.
ALTER TYPE "PremiumPlan" ADD VALUE 'SEMIANNUAL';

-- assinaturas já criadas eram todas do plano mensal
ALTER TABLE "PremiumSubscription" ADD COLUMN "plan" "PremiumPlan" NOT NULL DEFAULT 'MONTHLY';
ALTER TABLE "PremiumSubscription" ALTER COLUMN "plan" DROP DEFAULT;
