import Link from "next/link";
import { agentById } from "@/shared/agents/agents";
import type { HistoryItem } from "@/shared/history/history-types";

function formatTime(date: string): string {
  const value = new Date(date);
  const today = value.toDateString() === new Date().toDateString();
  return today
    ? value.toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" })
    : value.toLocaleDateString("en-GB", { day: "numeric", month: "short" });
}

type Props = { item: HistoryItem; active: boolean; onDelete: (item: HistoryItem) => void };

export function HistoryLink({ item, active, onDelete }: Props) {
  const agent = agentById(item.agent);
  return (
    <li className="group relative">
      <Link
        href={`${agent.href}?c=${item.id}`}
        className={`block rounded-lg py-1.5 pl-2 pr-8 text-sm ${active ? "bg-white/10 text-white" : "text-slate-300 hover:bg-white/5"}`}
      >
        <span className="block truncate">{item.title}</span>
        <span className="text-[11px] text-slate-400">
          {agent.persona} · {formatTime(item.updatedAt)}
        </span>
      </Link>
      <button
        type="button"
        onClick={() => onDelete(item)}
        aria-label={`Delete ${item.title}`}
        title="Delete"
        className="absolute right-1.5 top-2 rounded p-1 text-slate-400 opacity-0 hover:bg-red-500/20 hover:text-red-300 focus:opacity-100 group-hover:opacity-100"
      >
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
          <path d="M3 6h18M8 6V4h8v2M6 6l1 14h10l1-14" />
        </svg>
      </button>
    </li>
  );
}
