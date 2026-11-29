import { db } from "../../../db/pool";
import type { DocumentInfo } from "../types";

export async function listDocuments(): Promise<DocumentInfo[]> {
  const { rows } = await db().query<DocumentInfo>(
    `SELECT title, url, count(*)::int AS pages, sum(length(content))::int AS characters
       FROM pages GROUP BY title, url ORDER BY title`,
  );
  return rows;
}
