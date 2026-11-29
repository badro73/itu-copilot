import { MAX_DOCUMENT_CHARS } from "@/shared/reports/report-options";
import type { PageText } from "../knowledge/types";

export type DocumentText = { text: string; firstPage: number | null; lastPage: number | null; truncated: boolean };

function cleanText(text: string): string {
  return text.replace(/[ \t]+/g, " ").replace(/\n{3,}/g, "\n\n").trim();
}

function withPageMarker(page: number | null, text: string): string {
  return page === null ? text : `[page ${page}]\n${text}`;
}

function result(parts: string[], numbered: number[], truncated: boolean): DocumentText {
  return { text: parts.join("\n\n"), firstPage: numbered[0] ?? null, lastPage: numbered.at(-1) ?? null, truncated };
}

export function documentText(pages: PageText[], max = MAX_DOCUMENT_CHARS): DocumentText {
  const parts: string[] = [];
  const numbered: number[] = [];
  let length = 0;

  for (const { page, text } of pages) {
    const clean = cleanText(text);
    if (!clean) continue;
    const part = withPageMarker(page, clean);
    if (length + part.length > max) return result(parts, numbered, true);
    parts.push(part);
    length += part.length + 2;
    if (page !== null) numbered.push(page);
  }
  return result(parts, numbered, false);
}
