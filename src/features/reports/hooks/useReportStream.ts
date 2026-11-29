"use client";

import { useRef, useState } from "react";
import type { ReportMeta } from "@/shared/reports/report-options";
import { readText, requestReport } from "../lib/report-api";

const isAbort = (error: unknown) => error instanceof Error && error.name === "AbortError";

export type FinishedReport = { meta: ReportMeta; text: string };

export function useReportStream() {
  const [report, setReport] = useState("");
  const [meta, setMeta] = useState<ReportMeta | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const abort = useRef<AbortController | null>(null);

  function show(next: { report: string; meta: ReportMeta | null }) {
    setReport(next.report);
    setMeta(next.meta);
    setError("");
  }

  async function run(form: FormData): Promise<FinishedReport | null> {
    abort.current = new AbortController();
    show({ report: "", meta: null });
    setLoading(true);
    try {
      const response = await requestReport(form, abort.current.signal);
      setMeta(response.meta);
      return { meta: response.meta, text: await readText(response.body, setReport) };
    } catch (caught) {
      if (!isAbort(caught)) setError((caught as Error).message);
      return null;
    } finally {
      setLoading(false);
    }
  }

  return { report, meta, loading, error, show, run, stop: () => abort.current?.abort() };
}
