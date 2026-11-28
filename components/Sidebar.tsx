"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { AGENTS, type AgentCard } from "@/lib/agents-ui";
import { AgentAvatar } from "./AgentAvatar";
import { HistoryList } from "./HistoryList";

function AgentItem({ agent, active }: { agent: AgentCard; active: boolean }) {
  return (
    <Link
      href={agent.href}
      aria-current={active ? "page" : undefined}
      className={`flex items-center gap-3 rounded-2xl px-2.5 py-2 transition ${
        active ? "bg-accent/15" : "hover:bg-white/5"
      }`}
    >
      <span className="flex h-12 w-11 shrink-0 justify-center overflow-hidden rounded-xl bg-white/10">
        <AgentAvatar {...agent.look} size={44} animate={active} />
      </span>
      <span className="min-w-0 flex-1">
        <span className="block text-sm font-semibold text-white">
          {agent.persona} · {agent.name}
        </span>
        <span className="block text-xs text-slate-400">{agent.short}</span>
      </span>
      <span
        title={agent.status === "live" ? "Online" : "Soon"}
        className={`h-2 w-2 rounded-full ${agent.status === "live" ? "bg-emerald-400" : "bg-slate-500"}`}
      />
    </Link>
  );
}

export function Sidebar({ onNew, newLabel = "+ New conversation" }: { onNew?: () => void; newLabel?: string }) {
  const pathname = usePathname();

  return (
    <aside className="hidden w-72 shrink-0 flex-col gap-5 bg-brand-900 px-4 py-5 text-white md:flex">
      <Link href="/" className="flex items-center gap-3 px-1.5">
        <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent font-display font-bold text-brand-900">
          IC
        </span>
        <span>
          <span className="block font-display text-[17px] font-bold">ITU Copilot</span>
          <span className="block text-[11px] uppercase tracking-[0.14em] text-slate-400">Internal AI assistants</span>
        </span>
      </Link>

      {onNew && (
        <button
          onClick={onNew}
          className="min-h-11 w-full rounded-xl border border-white/20 px-3 text-sm font-semibold text-white hover:bg-white/5"
        >
          {newLabel}
        </button>
      )}

      <nav aria-label="Agents" className="-mx-1 flex-1 overflow-y-auto px-1">
        <p className="px-2 pb-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-400">Agents</p>
        <div className="space-y-1">
          {AGENTS.map((agent) => (
            <AgentItem key={agent.id} agent={agent} active={agent.href === pathname} />
          ))}
        </div>
        <HistoryList />
      </nav>

      <p className="px-1.5 text-xs leading-relaxed text-slate-400">
        Demo built on public ITU documents. Answers can be wrong: always check them. Conversations are saved in
        this demo&apos;s database (no login): do not paste confidential information. Not an official ITU product.
      </p>
    </aside>
  );
}
