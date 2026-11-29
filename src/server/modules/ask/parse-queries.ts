export const EXTRA_QUERIES = 3;

export function parseQueries(text: string): string[] {
  return text
    .split("\n")
    .map((line) => line.replace(/^[-*\d.\s"]+|"$/g, "").trim())
    .filter((line) => line.length > 1)
    .slice(0, EXTRA_QUERIES);
}
