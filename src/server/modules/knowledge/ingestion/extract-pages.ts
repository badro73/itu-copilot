import { readFile } from "node:fs/promises";
import { PDFParse } from "pdf-parse";
import type { PageText } from "../types";

export async function pdfPages(data: Uint8Array): Promise<PageText[]> {
  const parser = new PDFParse({ data });
  try {
    const { pages } = await parser.getText();
    return pages.map((p) => ({ page: p.num, text: p.text }));
  } finally {
    await parser.destroy();
  }
}

export function isPdf(fileName: string): boolean {
  return fileName.toLowerCase().endsWith(".pdf");
}

export async function filePages(path: string): Promise<PageText[]> {
  if (isPdf(path)) return pdfPages(new Uint8Array(await readFile(path)));
  return [{ page: null, text: await readFile(path, "utf8") }];
}
