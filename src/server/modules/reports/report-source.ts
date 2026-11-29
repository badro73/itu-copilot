import { FILE_TOO_BIG, isTooBig } from "@/shared/reports/report-options";
import { badRequest, tooLarge } from "../../http/http-error";
import { isPdf, pdfPages } from "../knowledge/ingestion/extract-pages";
import { getDocumentPages } from "../knowledge/queries/get-document-pages";
import type { PageText } from "../knowledge/types";

export type ReportSource = { title: string; url: string; pages: PageText[] };

async function uploadedPages(file: File): Promise<PageText[]> {
  try {
    if (isPdf(file.name)) return await pdfPages(new Uint8Array(await file.arrayBuffer()));
    return [{ page: null, text: await file.text() }];
  } catch {
    throw badRequest("This file could not be read. Try another PDF or a .txt file.");
  }
}

export async function sourceFromUpload(file: File): Promise<ReportSource> {
  if (isTooBig(file)) throw tooLarge(FILE_TOO_BIG);
  return { title: file.name, url: "", pages: await uploadedPages(file) };
}

export async function sourceFromLibrary(title: string): Promise<ReportSource> {
  const document = await getDocumentPages(title);
  if (!document) throw badRequest("Choose a document first.");
  return { title, url: document.url, pages: document.pages };
}
