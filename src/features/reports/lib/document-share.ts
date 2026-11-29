import { MAX_DOCUMENT_CHARS } from "@/shared/reports/report-options";

export function readableShare(characters: number): number | null {
  if (characters <= MAX_DOCUMENT_CHARS) return null;
  return Math.round((MAX_DOCUMENT_CHARS / characters) * 100);
}
