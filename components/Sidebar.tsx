"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { AGENTS, type AgentCard } from "@/lib/agents-ui";
import { HistoryList } from "./HistoryList";

function AgentItem({ agent, active }: { agent: AgentCard; active: boolean }) {
  const live = agent.status === "live";
  const body = (
    <>
      <div className="flex items-center justify-between">
        <span className={`text-sm font-medium ${active ? "text-brand-900" : "text-slate-700"}`}>
          {agent.name}
        </span>
        <span
          className={`rounded-full px-2 py-0.5 text-[10px] font-semibold uppercase ${
            live ? "bg-emerald-100 text-emerald-700" : "bg-slate-100 text-slate-500"
          }`}
        >
          {live ? "Live" : "Soon"}
        </span>
      </div>
      <p className="mt-0.5 text-xs text-slate-500">{agent.description}</p>
    </>
  );

  if (!live || !agent.href) {
    return <div className="rounded-lg px-3 py-2.5 opacity-60">{body}</div>;
  }
  return (
    <Link
      href={agent.href}
      aria-current={active ? "page" : undefined}
      className={`block rounded-lg px-3 py-2.5 transition ${
        active ? "bg-brand-50 ring-1 ring-brand-100" : "hover:bg-slate-50"
      }`}
    >
      {body}
    </Link>
  );
}

export function Sidebar({ onNew, newLabel = "+ New conversation" }: { onNew?: () => void; newLabel?: string }) {
  const pathname = usePathname();

  return (
    <aside className="hidden w-72 shrink-0 flex-col border-r border-slate-200 bg-white md:flex">
      <div className="flex items-center gap-3 border-b border-slate-200 px-5 py-4">
        <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-brand-700 text-sm font-bold text-white">
          IC
        </div>
        <div>
          <p className="font-semibold text-brand-900">ITU Copilot</p>
          <p className="text-xs text-slate-500">Internal AI assistants · demo</p>
        </div>
      </div>

      {onNew && (
        <div className="px-4 py-4">
          <button
            onClick={onNew}
            className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
          >
            {newLabel}
          </button>
        </div>
      )}

      <nav className={`flex-1 overflow-y-auto px-3 pb-4 ${onNew ? "" : "pt-4"}`}>
        <p className="px-2 pb-1 text-xs font-semibold uppercase tracking-wide text-slate-400">Agents</p>
        <div className="space-y-1">
          {AGENTS.map((agent) => (
            <AgentItem key={agent.id} agent={agent} active={agent.href === pathname} />
          ))}
        </div>
        <HistoryList />
      </nav>

      <div className="border-t border-slate-200 px-5 py-4 text-xs leading-relaxed text-slate-500">
        Demo built on public ITU documents. Answers can be wrong: always check them. Conversations are
        saved in this demo&apos;s database (no login): do not paste confidential information. Not an
        official ITU product.
      </div>
    </aside>
  );
}
