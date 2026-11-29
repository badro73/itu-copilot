export function linkPages(markdown: string, url: string): string {
  if (!url) return markdown;
  return markdown.replace(/\(p\.\s?(\d+)\)/g, (_, page) => `([p. ${page}](${url}#page=${page}))`);
}
