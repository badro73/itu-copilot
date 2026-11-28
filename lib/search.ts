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
 * Returns the `limit` most relevant passages for the question.
 */
export async function searchChunks(question: string, limit = 5): Promise<Passage[]> {
  const { rows } = await pool.query<Passage>(
    `SELECT id, title, url, page, content, ts_rank(tsv, q) AS score
       FROM chunks, websearch_to_tsquery('english', $1) q
      WHERE tsv @@ q
      ORDER BY score DESC
      LIMIT $2`,
    [question, limit],
  );
  return rows;
}
