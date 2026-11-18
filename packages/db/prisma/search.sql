-- Busca em texto com trigramas (pg_trgm): acelera o ILIKE em title/description.
-- Rode com: pnpm db:search
CREATE EXTENSION IF NOT EXISTS pg_trgm;

CREATE INDEX IF NOT EXISTS "Document_title_trgm_idx"
  ON "Document" USING gin ("title" gin_trgm_ops);

CREATE INDEX IF NOT EXISTS "Document_description_trgm_idx"
  ON "Document" USING gin ("description" gin_trgm_ops);
