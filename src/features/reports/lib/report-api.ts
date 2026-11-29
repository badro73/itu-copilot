import { REPORT_META_HEADER, type ReportMeta } from "@/shared/reports/report-options";
import { responseError } from "@/shared/lib/response-error";

export type ReportResponse = { meta: ReportMeta; body: ReadableStream<Uint8Array> };

export function readMeta(response: Response): ReportMeta {
  return JSON.parse(decodeURIComponent(response.headers.get(REPORT_META_HEADER) ?? "{}"));
}

export async function requestReport(form: FormData, signal: AbortSignal): Promise<ReportResponse> {
  const response = await fetch("/api/report", { method: "POST", body: form, signal });
  if (!response.ok || !response.body) throw new Error(await responseError(response));
  return { meta: readMeta(response), body: response.body };
}

export async function readText(body: ReadableStream<Uint8Array>, onText: (text: string) => void): Promise<string> {
  const reader = body.getReader();
  const decoder = new TextDecoder();
  let text = "";
  for (let chunk = await reader.read(); !chunk.done; chunk = await reader.read()) {
    text += decoder.decode(chunk.value, { stream: true });
    onText(text);
  }
  return text;
}
