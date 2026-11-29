import type { UIMessage } from "ai";

export type SourceLink = { id: string; url: string; page: number | null };
export type DocumentSources = { title: string; links: SourceLink[] };

export function pageOf(url: string): number | null {
  const match = url.match(/#page=(\d+)$/);
  return match ? Number(match[1]) : null;
}

export function groupSources(message: UIMessage, keep: (id: string) => boolean): DocumentSources[] {
  const groups = new Map<string, DocumentSources>();
  for (const part of message.parts) {
    if (part.type !== "source-url" || !keep(part.sourceId)) continue;
    const title = part.title ?? part.url;
    const group = groups.get(title) ?? { title, links: [] };
    group.links.push({ id: part.sourceId, url: part.url, page: pageOf(part.url) });
    groups.set(title, group);
  }
  return [...groups.values()];
}

export function countLinks(groups: DocumentSources[]): number {
  return groups.reduce((total, group) => total + group.links.length, 0);
}
