-- One row per passage ("chunk") of a public ITU document.
CREATE TABLE IF NOT EXISTS chunks (
  id       SERIAL PRIMARY KEY,
  title    TEXT NOT NULL,   -- document title, shown as the source
  url      TEXT NOT NULL,   -- public link to the document
  page     INT,             -- PDF page number, when known
  content  TEXT NOT NULL,   -- the passage itself
  tsv      TSVECTOR GENERATED ALWAYS AS (to_tsvector('english', content)) STORED
);

CREATE INDEX IF NOT EXISTS chunks_tsv_idx ON chunks USING GIN (tsv);

-- One row per page of each document: used by the Report Drafter to read a whole document.
CREATE TABLE IF NOT EXISTS pages (
  id       SERIAL PRIMARY KEY,
  title    TEXT NOT NULL,
  url      TEXT NOT NULL,
  page     INT,             -- PDF page number (NULL for .txt / .md files)
  content  TEXT NOT NULL
);

CREATE INDEX IF NOT EXISTS pages_title_idx ON pages (title, page);

-- History of the agents: one row per conversation, meeting analysis or report.
-- No login yet: everyone using this instance sees the same history.
CREATE TABLE IF NOT EXISTS conversations (
  id          UUID PRIMARY KEY,
  agent       TEXT NOT NULL CHECK (agent IN ('ask', 'meetings', 'reports')),
  title       TEXT NOT NULL,
  data        JSONB NOT NULL,       -- messages, meeting result or report, depending on the agent
  created_at  TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at  TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS conversations_updated_idx ON conversations (updated_at DESC);
