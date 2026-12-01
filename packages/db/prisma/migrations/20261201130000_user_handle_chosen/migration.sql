-- AlterTable: marca quando a pessoa escolheu o @ (null = onboarding pendente)
ALTER TABLE "User" ADD COLUMN "handleChosenAt" TIMESTAMP(3);

-- contas que já existiam nunca passam pelo onboarding: o @ gerado vale como escolhido
UPDATE "User" SET "handleChosenAt" = "createdAt" WHERE "handleChosenAt" IS NULL;
