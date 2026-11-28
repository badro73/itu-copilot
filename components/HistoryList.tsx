"use client";

import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useCallback, useEffect, useState } from "react";
import type { AgentId, HistoryItem } from "@/lib/history";
import { deleteHistory, HISTORY_EVENT } from "@/lib/history-client";

const AGENT_PAGES: Record<AgentId, { href: string; badge: string }> = {
  ask: { href: "/ask", badge: "Ada" },
  meetings: { href: "/meetings", badge: "Milo" },
  reports: { href: "/reports", badge: "Rae" },
};

function when(date: string): string {
  const d = new Date(date);
  const today = new Date();
  return d.toDateString() === today.toDateString()
    ? d.toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" })
    : d.toLocaleDateString("en-GB", { day: "numeric", month: "short" });
}

/** Saved conversations of all agents, newest first. Click to reopen, the bin icon to delete. */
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
      <p className="px-2 pb-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-400">History</p>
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
                    active ? "bg-white/10 text-white" : "text-slate-300 hover:bg-white/5"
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
                  className="absolute right-1.5 top-2 rounded p-1 text-xs text-slate-400 opacity-0 hover:bg-red-500/20 hover:text-red-300 focus:opacity-100 group-hover:opacity-100"
                >
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                    <path d="M3 6h18M8 6V4h8v2M6 6l1 14h10l1-14" />
                  </svg>
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
