-- AlterTable: incrementado a cada troca de senha; invalida tokens de sessão antigos
ALTER TABLE "User" ADD COLUMN "sessionEpoch" INTEGER NOT NULL DEFAULT 0;
