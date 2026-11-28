-- CreateEnum
CREATE TYPE "FeedPostKind" AS ENUM ('STUDY', 'PROJECT', 'RESEARCH', 'EXTENSION', 'QUESTION');

-- AlterTable: os posts que já existem ficam como estudo
ALTER TABLE "FeedPost" ADD COLUMN "kind" "FeedPostKind" NOT NULL DEFAULT 'STUDY';
