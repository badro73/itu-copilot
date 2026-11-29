"use client";

import { useState } from "react";
import { REPORT_TYPES, type ReportMeta } from "@/shared/reports/report-options";
import { useSavedConversation } from "@/features/history/hooks/useSavedConversation";
import { toFormData, type ReportSettings } from "../lib/report-settings";
import { useReportStream } from "./useReportStream";

type SavedSettings = Pick<ReportSettings, "type" | "language" | "audience">;
type ReportHistory = SavedSettings & { meta: ReportMeta; report: string };

export function useReportDraft(onOpenSettings: (settings: SavedSettings) => void) {
  const stream = useReportStream();
  const [showForm, setShowForm] = useState(true);

  const history = useSavedConversation<ReportHistory>("reports", ({ data }) => {
    onOpenSettings({ type: data.type, language: data.language, audience: data.audience });
    stream.show({ report: data.report, meta: data.meta });
    setShowForm(false);
  });

  async function generate(settings: ReportSettings) {
    setShowForm(false);
    const finished = await stream.run(toFormData(settings));
    if (!finished?.text.trim()) return;
    const { type, language, audience } = settings;
    const title = `${REPORT_TYPES[type].label} – ${finished.meta.title}`;
    history.save(title, { type, language, audience, meta: finished.meta, report: finished.text }, { asNewItem: true });
  }

  function startOver() {
    stream.stop();
    stream.show({ report: "", meta: null });
    setShowForm(true);
    history.reset();
  }

  return { ...stream, showForm, changeOptions: () => setShowForm(true), generate, startOver };
}
