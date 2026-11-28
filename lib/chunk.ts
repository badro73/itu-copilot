/**
 * Split a text into overlapping passages of about `size` words.
 * The overlap keeps an idea from being cut in two between passages.
 */
export function chunkText(text: string, size = 500, overlap = 80): string[] {
  return chunkPages([{ page: null, text }], size, overlap).map((c) => c.content);
}

export type PageText = { page: number | null; text: string };
export type Chunk = { page: number | null; content: string };

/**
 * Split a document made of pages into passages of about `size` words.
 * Short pages are merged, so an article spread over several pages stays together.
 * Each passage keeps the page where it starts, for the citation.
 */
export function chunkPages(pages: PageText[], size = 500, overlap = 80): Chunk[] {
  const words: { word: string; page: number | null }[] = [];
  for (const { page, text } of pages) {
    for (const word of text.replace(/\s+/g, " ").trim().split(" ")) {
      if (word) words.push({ word, page });
    }
  }
  if (words.length === 0) return [];

  const chunks: Chunk[] = [];
  const step = Math.max(1, size - overlap);
  for (let start = 0; start < words.length; start += step) {
    const slice = words.slice(start, start + size);
    chunks.push({ page: slice[0].page, content: slice.map((w) => w.word).join(" ") });
    if (start + size >= words.length) break;
  }
  return chunks;
}
