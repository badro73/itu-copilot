export function reportFileName(title: string, type: string): string {
  const base = (title || "report")
    .replace(/\.[a-z]+$/i, "")
    .replace(/[^\w-]+/g, "-")
    .slice(0, 60);
  return `${base}-${type}.md`;
}
