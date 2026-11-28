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
