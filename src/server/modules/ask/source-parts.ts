import type { Passage } from "../knowledge/types";

export type SourceUrlPart = { type: "source-url"; sourceId: string; url: string; title: string };

export function pageUrl(url: string, page: number | null): string {
  return page ? `${url}#page=${page}` : url;
}

export function sourceParts(passages: Passage[]): SourceUrlPart[] {
  return passages.map((passage, index) => ({
    type: "source-url",
    sourceId: String(index + 1),
    url: pageUrl(passage.url, passage.page),
    title: passage.title,
  }));
}
