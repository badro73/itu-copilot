import { PDFParse } from "pdf-parse";

export type PageText = { page: number | null; text: string };

/** Extract the text of a PDF, page by page. */
export async function pdfPages(data: Uint8Array): Promise<PageText[]> {
  const parser = new PDFParse({ data });
  try {
    const result = await parser.getText();
    return result.pages.map((p) => ({ page: p.num, text: p.text }));
  } finally {
    await parser.destroy();
  }
}
