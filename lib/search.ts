import { pool } from "./db";

export type Passage = {
  id: number;
  title: string;
  url: string;
  page: number | null;
  content: string;
  score: number;
};

/**
 * Full-text search over the ITU passages.
 *
 * Score of a passage =
 *   sum of the weights of the question words it contains (rare words like "rapporteur"
 *   weigh more than words found everywhere like "itu" – the idea behind TF-IDF)
 * + ts_rank_cd (rewards passages where the words are close together)
 * + 1 bonus if the passage contains all the words.
 */
export async function searchChunks(question: string, limit = 6): Promise<Passage[]> {
  const { rows } = await pool.query<Passage>(
    `WITH terms AS (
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
      LIMIT $2`,
    [question, limit],
  );
  return rows;
}

/** Run several searches and keep the best passages, without duplicates. */
export async function searchMany(queries: string[], limit = 8): Promise<Passage[]> {
  const best = new Map<number, Passage>();
  for (const query of queries) {
    for (const passage of await searchChunks(query, limit)) {
      const known = best.get(passage.id);
      if (!known || passage.score > known.score) best.set(passage.id, passage);
    }
  }
  return [...best.values()].sort((a, b) => b.score - a.score).slice(0, limit);
}
