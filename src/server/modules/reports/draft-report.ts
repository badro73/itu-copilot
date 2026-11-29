import "server-only";
import { streamText, toTextStream } from "ai";
import type { ReportMeta } from "@/shared/reports/report-options";
import { chatModel } from "../../ai/model";
import { badRequest } from "../../http/http-error";
import { documentText, type DocumentText } from "./document-text";
import { documentPrompt, reportInstructions } from "./instructions";
import type { ReportRequest } from "./report-request";

const MIN_TEXT_CHARS = 200;

export type ReportDraft = { meta: ReportMeta; stream: ReadableStream<string> };

function reportMeta(request: ReportRequest, text: DocumentText): ReportMeta {
  return {
    title: request.source.title,
    url: request.source.url,
    pages: `${text.firstPage ?? ""}-${text.lastPage ?? ""}`,
    totalPages: request.source.pages.length,
    truncated: text.truncated,
  };
}

export function draftReport(request: ReportRequest): ReportDraft {
  const text = documentText(request.source.pages);
  if (text.text.length < MIN_TEXT_CHARS) {
    throw badRequest("No text was found in this document (it may be a scanned PDF).");
  }
  const result = streamText({
    model: chatModel(),
    system: reportInstructions(request.settings),
    prompt: documentPrompt(request.source.title, text.text),
    maxOutputTokens: 4000,
    onError: ({ error }) => console.error("[reports]", error),
  });
  return { meta: reportMeta(request, text), stream: toTextStream({ stream: result.stream }) };
}
