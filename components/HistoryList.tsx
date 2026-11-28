"use client";

import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useCallback, useEffect, useState } from "react";
import type { AgentId, HistoryItem } from "@/lib/history";
import { deleteHistory, HISTORY_EVENT } from "@/lib/history-client";

const AGENT_PAGES: Record<AgentId, { href: string; badge: string }> = {
  ask: { href: "/", badge: "Ask" },
  meetings: { href: "/meetings", badge: "Meeting" },
  reports: { href: "/reports", badge: "Report" },
};

function when(date: string): string {
  const d = new Date(date);
  const today = new Date();
  return d.toDateString() === today.toDateString()
    ? d.toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" })
    : d.toLocaleDateString("en-GB", { day: "numeric", month: "short" });
}

/** Saved conversations of all agents, newest first. Click to reopen, 🗑 to delete. */
export function HistoryList() {
  const [items, setItems] = useState<HistoryItem[] | null>(null);
  const pathname = usePathname();
  const router = useRouter();
  const openId = useSearchParams().get("c");

  const refresh = useCallback(() => {
    fetch("/api/history")
      .then((res) => (res.ok ? res.json() : []))
      .then(setItems)
      .catch(() => setItems([]));
  }, []);

  useEffect(() => {
    refresh();
    window.addEventListener(HISTORY_EVENT, refresh);
    return () => window.removeEventListener(HISTORY_EVENT, refresh);
  }, [refresh]);

  async function remove(item: HistoryItem) {
    if (!window.confirm(`Delete "${item.title}"? This cannot be undone.`)) return;
    await deleteHistory(item.id);
    if (item.id === openId) router.replace(pathname);
  }

  return (
    <div className="mt-5">
      <p className="px-2 pb-1 text-xs font-semibold uppercase tracking-wide text-slate-400">History</p>
      {items === null ? (
        <p className="px-2 text-xs text-slate-400">Loading…</p>
      ) : items.length === 0 ? (
        <p className="px-2 text-xs text-slate-400">Nothing saved yet.</p>
      ) : (
        <ul className="space-y-0.5">
          {items.map((item) => {
            const page = AGENT_PAGES[item.agent];
            const active = item.id === openId;
            return (
              <li key={item.id} className="group relative">
                <Link
                  href={`${page.href}?c=${item.id}`}
                  className={`block rounded-lg py-1.5 pl-2 pr-8 text-sm ${
                    active ? "bg-brand-50 text-brand-900" : "text-slate-700 hover:bg-slate-50"
                  }`}
                >
                  <span className="block truncate">{item.title}</span>
                  <span className="text-[11px] text-slate-400">
                    {page.badge} · {when(item.updatedAt)}
                  </span>
                </Link>
                <button
                  type="button"
                  onClick={() => remove(item)}
                  aria-label={`Delete ${item.title}`}
                  title="Delete"
                  className="absolute right-1.5 top-2 rounded p-1 text-xs text-slate-400 opacity-0 hover:bg-red-50 hover:text-red-600 focus:opacity-100 group-hover:opacity-100"
                >
                  🗑
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
