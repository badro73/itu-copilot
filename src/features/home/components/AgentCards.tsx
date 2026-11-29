import { AGENTS } from "@/shared/agents/agents";
import { AgentCard } from "./AgentCard";

export function AgentCards() {
  return (
    <section id="agents" className="mx-auto max-w-6xl px-6 pb-6 pt-16">
      <p className="text-[13px] font-semibold uppercase tracking-[0.14em] text-brand-600">Meet the team</p>
      <h2 className="mt-2.5 font-display text-4xl font-bold tracking-tight text-brand-900">Three agents, one rule: no source, no answer.</h2>
      <div className="mt-9 flex flex-wrap gap-6">
        {AGENTS.map((agent) => (
          <AgentCard key={agent.id} agent={agent} />
        ))}
      </div>
    </section>
  );
}
