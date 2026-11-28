/**
 * Split a text into overlapping passages of about `size` words.
 * The overlap keeps an idea from being cut in two between passages.
 */
export function chunkText(text: string, size = 800, overlap = 100): string[] {
  const words = text.replace(/\s+/g, " ").trim().split(" ").filter(Boolean);
  if (words.length === 0) return [];

  const chunks: string[] = [];
  const step = Math.max(1, size - overlap);
  for (let start = 0; start < words.length; start += step) {
    chunks.push(words.slice(start, start + size).join(" "));
    if (start + size >= words.length) break;
  }
  return chunks;
}
