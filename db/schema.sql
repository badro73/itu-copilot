CREATE TABLE IF NOT EXISTS chunks (
  id       SERIAL PRIMARY KEY,
  title    TEXT NOT NULL,
  url      TEXT NOT NULL,
  page     INT,
  content  TEXT NOT NULL,
  tsv      TSVECTOR GENERATED ALWAYS AS (to_tsvector('english', content)) STORED
);

CREATE INDEX IF NOT EXISTS chunks_tsv_idx ON chunks USING GIN (tsv);

CREATE TABLE IF NOT EXISTS pages (
  id       SERIAL PRIMARY KEY,
  title    TEXT NOT NULL,
  url      TEXT NOT NULL,
  page     INT,
  content  TEXT NOT NULL
);

CREATE INDEX IF NOT EXISTS pages_title_idx ON pages (title, page);

CREATE TABLE IF NOT EXISTS conversations (
  id          UUID PRIMARY KEY,
  agent       TEXT NOT NULL CHECK (agent IN ('ask', 'meetings', 'reports')),
  title       TEXT NOT NULL,
  data        JSONB NOT NULL,
  created_at  TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at  TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS conversations_updated_idx ON conversations (updated_at DESC);
