"use client";

import { useState } from "react";
import { DEFAULT_SETTINGS, type ReportSettings } from "../lib/report-settings";

export function useReportSettings() {
  const [settings, setSettings] = useState<ReportSettings>(DEFAULT_SETTINGS);
  const update = (patch: Partial<ReportSettings>) => setSettings((current) => ({ ...current, ...patch }));
  return { settings, update };
}
