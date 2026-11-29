import { z } from "zod";
import { LANGUAGES, MAX_AUDIENCE_CHARS, REPORT_TYPE_IDS } from "@/shared/reports/report-options";
import { validate } from "../../http/validate";
import type { ReportSettings } from "./instructions";
import { sourceFromLibrary, sourceFromUpload, type ReportSource } from "./report-source";

const settingsSchema = z.object({
  type: z.enum(REPORT_TYPE_IDS, "Unknown report type."),
  language: z.enum(LANGUAGES, "Unknown language."),
  audience: z.string().trim().max(MAX_AUDIENCE_CHARS).default(""),
});

export type ReportRequest = { settings: ReportSettings; source: ReportSource };

function field(form: FormData, name: string): string | undefined {
  const value = form.get(name);
  return typeof value === "string" ? value : undefined;
}

function loadSource(form: FormData): Promise<ReportSource> {
  const file = form.get("file");
  if (file instanceof File && file.size > 0) return sourceFromUpload(file);
  return sourceFromLibrary(field(form, "title") ?? "");
}

export async function readReportRequest(form: FormData): Promise<ReportRequest> {
  const settings = validate(settingsSchema, {
    type: field(form, "type"),
    language: field(form, "language") ?? "English",
    audience: field(form, "audience"),
  });
  return { settings, source: await loadSource(form) };
}
