import { createTextStreamResponse, streamText, toTextStream } from "ai";
import { documentPages } from "@/lib/documents";
import { chatModel } from "@/lib/model";
import { pdfPages, type PageText } from "@/lib/pdf";
import { documentText, LANGUAGES, REPORT_TYPES, reportInstructions, type Language, type ReportType } from "@/lib/report";

export const maxDuration = 120;
const MAX_UPLOAD_BYTES = 15 * 1024 * 1024;

function fail(message: string, status = 400) {
  return new Response(message, { status });
}

/**
 * Write a draft report about one document.
 * The form sends either `title` (an ITU document already loaded) or `file` (a PDF or .txt).
 * Information about the pages used is sent in headers, the report itself is streamed as text.
 */
export async function POST(req: Request) {
  const form = await req.formData();
  const type = String(form.get("type") ?? "") as ReportType;
  const language = String(form.get("language") ?? "English") as Language;
  const audience = String(form.get("audience") ?? "").slice(0, 200).trim();
  if (!(type in REPORT_TYPES)) return fail("Unknown report type.");
  if (!LANGUAGES.includes(language)) return fail("Unknown language.");

  let title: string;
  let url = "";
  let pages: PageText[];

  const file = form.get("file");
  if (file instanceof File && file.size > 0) {
    if (file.size > MAX_UPLOAD_BYTES) return fail("The file is too big (max 15 MB).", 413);
    title = file.name;
    try {
      pages = file.name.toLowerCase().endsWith(".pdf")
        ? await pdfPages(new Uint8Array(await file.arrayBuffer()))
        : [{ page: null, text: await file.text() }];
    } catch {
      return fail("This file could not be read. Try another PDF or a .txt file.");
    }
  } else {
    title = String(form.get("title") ?? "");
    const doc = title ? await documentPages(title) : null;
    if (!doc) return fail("Choose a document first.");
    url = doc.url;
    pages = doc.pages;
  }

  const doc = documentText(pages);
  if (doc.text.length < 200) {
    return fail("No text was found in this document (it may be a scanned PDF).");
  }

  const result = streamText({
    model: chatModel(),
    system: reportInstructions(type, language, audience),
    prompt: `<document title="${title.replace(/"/g, "'")}">\n${doc.text}\n</document>`,
    maxOutputTokens: 4000,
    onError: ({ error }) => console.error("[report] error:", error),
  });

  return createTextStreamResponse({
    stream: toTextStream({ stream: result.stream }),
    headers: {
      "x-doc-title": encodeURIComponent(title),
      "x-doc-url": encodeURIComponent(url),
      "x-doc-pages": `${doc.firstPage ?? ""}-${doc.lastPage ?? ""}`,
      "x-doc-total-pages": String(pages.length),
      "x-doc-truncated": String(doc.truncated),
    },
  });
}
