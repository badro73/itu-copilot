import { agentById, type AgentCard } from "@/lib/agents-ui";
import { AgentAvatar } from "./AgentAvatar";

/** Top bar of an agent page: its character, name and what it does. */
export function AgentHeader({ agentId, subtitle }: { agentId: AgentCard["id"]; subtitle: string }) {
  const agent = agentById(agentId);
  return (
    <header className="flex flex-wrap items-center gap-3.5 border-b border-slate-200 bg-white px-6 py-3">
      <span className="flex h-14 w-[52px] justify-center overflow-hidden rounded-2xl" style={{ background: agent.tint }}>
        <AgentAvatar {...agent.look} size={52} />
      </span>
      <div className="min-w-[200px] flex-1">
        <h1 className="font-display text-xl font-bold text-brand-900">
          {agent.persona} · {agent.name}
        </h1>
        <p className="text-[13px] text-slate-500">{subtitle}</p>
      </div>
      <span className="rounded-full border border-orange-200 bg-orange-50 px-3 py-1 text-xs font-semibold text-orange-800">
        Demo
      </span>
    </header>
  );
}
