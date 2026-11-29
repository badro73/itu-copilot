import type { Language, ReportType } from "@/shared/reports/report-options";

export type SourceMode = "library" | "upload";

export type ReportSettings = {
  mode: SourceMode;
  title: string;
  file: File | null;
  type: ReportType;
  language: Language;
  audience: string;
};

export const DEFAULT_SETTINGS: ReportSettings = {
  mode: "library",
  title: "",
  file: null,
  type: "executive-summary",
  language: "English",
  audience: "",
};

export function hasSource(settings: ReportSettings): boolean {
  return settings.mode === "library" ? Boolean(settings.title) : Boolean(settings.file);
}

export function toFormData(settings: ReportSettings): FormData {
  const form = new FormData();
  form.set("type", settings.type);
  form.set("language", settings.language);
  form.set("audience", settings.audience);
  if (settings.mode === "upload" && settings.file) form.set("file", settings.file);
  else form.set("title", settings.title);
  return form;
}
