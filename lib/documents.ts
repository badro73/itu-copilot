import { pool } from "./db";
import type { PageText } from "./pdf";

export type DocumentInfo = { title: string; url: string; pages: number; characters: number };

/** The ITU documents loaded with `make ingest`, for the Report Drafter's list. */
export async function listDocuments(): Promise<DocumentInfo[]> {
  const { rows } = await pool.query<DocumentInfo>(
    `SELECT title, url, count(*)::int AS pages, sum(length(content))::int AS characters
       FROM pages GROUP BY title, url ORDER BY title`,
  );
  return rows;
}

/** All the pages of one document, in order. */
export async function documentPages(title: string): Promise<{ url: string; pages: PageText[] } | null> {
  const { rows } = await pool.query<{ url: string; page: number | null; content: string }>(
    "SELECT url, page, content FROM pages WHERE title = $1 ORDER BY page NULLS FIRST, id",
    [title],
  );
  if (rows.length === 0) return null;
  return { url: rows[0].url, pages: rows.map((r) => ({ page: r.page, text: r.content })) };
}
