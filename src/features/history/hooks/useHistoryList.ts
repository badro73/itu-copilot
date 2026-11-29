"use client";

import { useCallback, useEffect, useState } from "react";
import type { HistoryItem } from "@/shared/history/history-types";
import { HISTORY_CHANGED, listHistory } from "../api/history-api";

export function useHistoryList() {
  const [items, setItems] = useState<HistoryItem[] | null>(null);

  const refresh = useCallback(() => {
    listHistory()
      .then(setItems)
      .catch(() => setItems([]));
  }, []);

  useEffect(() => {
    refresh();
    window.addEventListener(HISTORY_CHANGED, refresh);
    return () => window.removeEventListener(HISTORY_CHANGED, refresh);
  }, [refresh]);

  return items;
}
