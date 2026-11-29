export const REPORT_TYPES = {
  "executive-summary": { label: "Executive summary", hint: "1 page for senior management" },
  "briefing-note": { label: "Briefing note", hint: "Background, key points, next steps" },
  "key-points": { label: "Key points", hint: "Short bullet list" },
} as const;

export type ReportType = keyof typeof REPORT_TYPES;
export const REPORT_TYPE_IDS = Object.keys(REPORT_TYPES) as ReportType[];

export const LANGUAGES = ["English", "French"] as const;
export type Language = (typeof LANGUAGES)[number];

export const MAX_DOCUMENT_CHARS = 400_000;
export const MAX_UPLOAD_BYTES = 15 * 1024 * 1024;
export const MAX_AUDIENCE_CHARS = 200;

export type ReportMeta = {
  title: string;
  url: string;
  pages: string;
  totalPages: number;
  truncated: boolean;
};

export const REPORT_META_HEADER = "x-report-meta";
