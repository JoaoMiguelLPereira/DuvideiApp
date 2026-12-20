-- Publicações escondidas até a moderação revisar
ALTER TABLE "FeedPost" ADD COLUMN "hiddenAt" TIMESTAMP(3);
ALTER TABLE "FeedPost" ADD COLUMN "hiddenReason" TEXT;

-- Denúncias abertas pela moderação automática não têm quem denunciou
ALTER TABLE "Report" ALTER COLUMN "reporterId" DROP NOT NULL;
