import { db } from "../../../db/pool";
import type { DocumentPages } from "../types";

type PageRow = { url: string; page: number | null; content: string };

export async function getDocumentPages(title: string): Promise<DocumentPages | null> {
  const { rows } = await db().query<PageRow>(
    "SELECT url, page, content FROM pages WHERE title = $1 ORDER BY page NULLS FIRST, id",
    [title],
  );
  if (rows.length === 0) return null;
  return { url: rows[0].url, pages: rows.map((row) => ({ page: row.page, text: row.content })) };
}
