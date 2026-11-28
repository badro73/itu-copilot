/**
 * Load public ITU documents into PostgreSQL.
 *
 * 1. Read corpus/sources.json (file, title, public url for each document).
 * 2. Extract the text (PDF page by page, or plain .txt / .md files).
 * 3. Split it into overlapping passages (short pages are merged, each passage keeps its first page).
 * 4. Insert each passage into the `chunks` table.
 *
 * Usage: npm run ingest
 */
import { readFile } from "node:fs/promises";
import path from "node:path";
import { PDFParse } from "pdf-parse";
import { Pool } from "pg";
import { chunkPages } from "../lib/chunk";

type Source = { file: string; title: string; url: string };
type Page = { page: number | null; text: string };

const CORPUS_DIR = path.join(process.cwd(), "corpus");

async function extractPages(filePath: string): Promise<Page[]> {
  if (filePath.toLowerCase().endsWith(".pdf")) {
    const parser = new PDFParse({ data: await readFile(filePath) });
    try {
      const result = await parser.getText();
      return result.pages.map((p) => ({ page: p.num, text: p.text }));
    } finally {
      await parser.destroy();
    }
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
  await pool.query("TRUNCATE chunks RESTART IDENTITY");

  let total = 0;
  for (const source of sources) {
    const pages = await extractPages(path.join(CORPUS_DIR, "files", source.file));
    let count = 0;
    for (const { page, content } of chunkPages(pages)) {
      await pool.query(
        "INSERT INTO chunks (title, url, page, content) VALUES ($1, $2, $3, $4)",
        [source.title, source.url, page, content],
      );
      count++;
    }
    console.log(`✔ ${source.title}: ${count} passages`);
    total += count;
  }

  console.log(`Done: ${total} passages from ${sources.length} documents.`);
  await pool.end();
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
