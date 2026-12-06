-- Plano premium: até quando a pessoa tem acesso aos recursos pagos.
ALTER TABLE "User" ADD COLUMN "premiumUntil" TIMESTAMP(3);
