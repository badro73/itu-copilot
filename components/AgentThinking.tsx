import { agentById, type AgentCard } from "@/lib/agents-ui";
import { AgentAvatar } from "./AgentAvatar";

/** "The agent is working" card: the character thinks, the steps say what it does. */
export function AgentThinking({ agentId, title, steps }: { agentId: AgentCard["id"]; title: string; steps: string[] }) {
  const agent = agentById(agentId);
  return (
    <div className="msg-in flex items-start gap-3" role="status">
      <span className="flex h-12 w-11 shrink-0 justify-center overflow-hidden rounded-2xl" style={{ background: agent.tint }}>
        <AgentAvatar {...agent.look} mood="thinking" size={44} />
      </span>
      <div className="min-w-0 flex-1 rounded-2xl rounded-tl-md border border-slate-200 bg-white px-5 py-4">
        <p className="text-sm font-semibold text-brand-600">{title}</p>
        <ol className="mt-2 list-decimal pl-5 text-[13px] leading-7 text-slate-600">
          {steps.map((step) => (
            <li key={step}>{step}</li>
          ))}
        </ol>
        <div aria-hidden className="mt-3 flex flex-col gap-2">
          <div className="shimmer h-2.5 w-[92%] rounded-md" />
          <div className="shimmer h-2.5 w-[70%] rounded-md" />
        </div>
      </div>
    </div>
  );
}
