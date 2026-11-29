import type { Chunk, PageText } from "../types";

type Word = { word: string; page: number | null };

export const CHUNK_SIZE = 500;
export const CHUNK_OVERLAP = 80;

function wordsOf(pages: PageText[]): Word[] {
  return pages.flatMap(({ page, text }) =>
    text
      .split(/\s+/)
      .filter(Boolean)
      .map((word) => ({ word, page })),
  );
}

function toChunk(words: Word[]): Chunk {
  return { page: words[0].page, content: words.map((w) => w.word).join(" ") };
}

export function chunkPages(pages: PageText[], size = CHUNK_SIZE, overlap = CHUNK_OVERLAP): Chunk[] {
  const words = wordsOf(pages);
  const step = Math.max(1, size - overlap);
  const chunks: Chunk[] = [];
  for (let start = 0; start < words.length; start += step) {
    chunks.push(toChunk(words.slice(start, start + size)));
    if (start + size >= words.length) break;
  }
  return chunks;
}
