-- Tutorial salvo na conta (e não só no aparelho) e troca do @ com intervalo
ALTER TABLE "User" ADD COLUMN "handleChangedAt" TIMESTAMP(3);
ALTER TABLE "User" ADD COLUMN "tourCompletedAt" TIMESTAMP(3);

-- contas que já existem não veem o tutorial de novo sozinho
UPDATE "User" SET "tourCompletedAt" = CURRENT_TIMESTAMP;
