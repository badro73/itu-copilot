import { db } from "../../../db/pool";
import type { Chunk, PageText, SourceDocument } from "../types";

export async function clearKnowledge(): Promise<void> {
  await db().query("TRUNCATE chunks, pages RESTART IDENTITY");
}

export async function savePages(source: SourceDocument, pages: PageText[]): Promise<void> {
  for (const { page, text } of pages) {
    const content = text.trim();
    if (!content) continue;
    await db().query("INSERT INTO pages (title, url, page, content) VALUES ($1, $2, $3, $4)", [
      source.title,
      source.url,
      page,
      content,
    ]);
  }
}

export async function saveChunks(source: SourceDocument, chunks: Chunk[]): Promise<void> {
  for (const { page, content } of chunks) {
    await db().query("INSERT INTO chunks (title, url, page, content) VALUES ($1, $2, $3, $4)", [
      source.title,
      source.url,
      page,
      content,
    ]);
  }
}

export async function closeKnowledgeStore(): Promise<void> {
  await db().end();
}
