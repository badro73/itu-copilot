/**
 * Load public ITU documents into PostgreSQL.
 *
 * 1. Read corpus/sources.json (file, title, public url for each document).
 * 2. Extract the text (PDF page by page, or plain .txt / .md files).
 * 3. Split it into overlapping passages (short pages are merged, each passage keeps its first page).
 * 4. Insert each passage into the `chunks` table (for search),
 *    and each full page into the `pages` table (for the Report Drafter).
 *
 * Usage: npm run ingest
 */
import { readFile } from "node:fs/promises";
import path from "node:path";
import { Pool } from "pg";
import { chunkPages } from "../lib/chunk";
import { pdfPages, type PageText } from "../lib/pdf";

type Source = { file: string; title: string; url: string };

const CORPUS_DIR = path.join(process.cwd(), "corpus");

async function extractPages(filePath: string): Promise<PageText[]> {
  if (filePath.toLowerCase().endsWith(".pdf")) {
    return pdfPages(new Uint8Array(await readFile(filePath)));
  }
  // .txt or .md: the whole file is one "page"
  return [{ page: null, text: await readFile(filePath, "utf8") }];
}

async function main() {
  const pool = new Pool({ connectionString: process.env.DATABASE_URL });
  const sources: Source[] = JSON.parse(
    await readFile(path.join(CORPUS_DIR, "sources.json"), "utf8"),
  );

  // Start from a clean table so the script can be run again safely.
  await pool.query("TRUNCATE chunks, pages RESTART IDENTITY");

  let total = 0;
  for (const source of sources) {
    const pages = await extractPages(path.join(CORPUS_DIR, "files", source.file));
    for (const { page, text } of pages) {
      const content = text.trim();
      if (!content) continue;
      await pool.query("INSERT INTO pages (title, url, page, content) VALUES ($1, $2, $3, $4)", [
        source.title,
        source.url,
        page,
        content,
      ]);
    }

    let count = 0;
    for (const { page, content } of chunkPages(pages)) {
      await pool.query(
        "INSERT INTO chunks (title, url, page, content) VALUES ($1, $2, $3, $4)",
        [source.title, source.url, page, content],
      );
      count++;
    }
    console.log(`✔ ${source.title}: ${pages.length} pages, ${count} passages`);
    total += count;
  }

  console.log(`Done: ${total} passages from ${sources.length} documents.`);
  await pool.end();
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
