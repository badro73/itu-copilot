import Link from "next/link";
import type { AgentCard as Agent } from "@/shared/agents/agents";
import { AgentAvatar } from "@/shared/ui/AgentAvatar";

export function AgentCard({ agent }: { agent: Agent }) {
  return (
    <article className="lift flex min-w-0 flex-[1_1_300px] flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white">
      <div className="flex justify-center pt-5" style={{ background: agent.tint }}>
        <AgentAvatar {...agent.look} mood={agent.id === "meetings" ? "wave" : "idle"} size={150} />
      </div>
      <div className="flex flex-1 flex-col gap-3.5 p-6">
        <div className="flex items-center justify-between gap-3">
          <h3 className="font-display text-[22px] font-bold text-brand-900">
            {agent.persona} · {agent.name}
          </h3>
          <span className="rounded-full bg-emerald-100 px-2.5 py-1 text-xs font-semibold text-emerald-800">Live</span>
        </div>
        <p className="leading-relaxed text-slate-600">{agent.description}</p>
        <ul className="list-disc pl-5 text-[15px] leading-7 text-slate-700">
          {agent.bullets.map((bullet) => (
            <li key={bullet}>{bullet}</li>
          ))}
        </ul>
        <p className="rounded-xl bg-slate-100 px-3.5 py-3 text-sm text-slate-700">{agent.example}</p>
        <Link href={agent.href} className="mt-auto inline-flex min-h-[46px] items-center justify-center rounded-xl bg-brand-900 font-semibold text-white hover:bg-navy-800">
          Open {agent.persona}
        </Link>
      </div>
    </article>
  );
}
