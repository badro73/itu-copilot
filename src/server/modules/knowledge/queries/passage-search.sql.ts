export const PASSAGE_SEARCH_SQL = `
WITH terms AS (
  SELECT DISTINCT unnest(tsvector_to_array(to_tsvector('english', $1))) AS lexeme
),
total AS (SELECT count(*)::float AS n FROM chunks),
weights AS (
  SELECT lexeme,
         ln((SELECT n FROM total) /
            (1 + (SELECT count(*) FROM chunks WHERE tsv @@ to_tsquery('simple', quote_literal(lexeme))))) AS idf
    FROM terms
),
q AS (
  SELECT websearch_to_tsquery('english', $1) AS strict,
         replace(plainto_tsquery('english', $1)::text, '&', '|')::tsquery AS loose
)
SELECT c.id, c.title, c.url, c.page, c.content,
       (SELECT coalesce(sum(greatest(w.idf, 0)), 0) FROM weights w
         WHERE c.tsv @@ to_tsquery('simple', quote_literal(w.lexeme)))
       + ts_rank_cd(c.tsv, q.loose)
       + CASE WHEN c.tsv @@ q.strict THEN 1 ELSE 0 END AS score
  FROM chunks c, q
 WHERE c.tsv @@ q.loose
 ORDER BY score DESC
 LIMIT $2`;
