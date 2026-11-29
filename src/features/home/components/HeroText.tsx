import Link from "next/link";
import { AGENTS, agentById } from "@/shared/agents/agents";

function LiveBadge() {
  const live = AGENTS.filter((agent) => agent.status === "live").length;
  return (
    <span className="inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-white/10 px-3.5 py-2 text-[13px] text-slate-200">
      <span className="relative inline-flex h-2 w-2">
        <span className="live-ping absolute inset-0 rounded-full bg-emerald-400" />
        <span className="relative h-2 w-2 rounded-full bg-emerald-400" />
      </span>
      {live} agents online · public ITU documents
    </span>
  );
}

export function HeroText() {
  const [ada, milo, rae] = [agentById("ask"), agentById("meetings"), agentById("reports")];
  return (
    <div className="enter min-w-0 flex-[1_1_420px]">
      <LiveBadge />
      <h1 className="mt-5 font-display text-[clamp(40px,5.4vw,66px)] font-bold leading-[1.02] tracking-tight">
        Your AI team,
        <br />
        <span className="text-accent">ready for ITU work.</span>
      </h1>
      <p className="mt-5 max-w-lg text-lg leading-relaxed text-slate-300">
        {ada.persona} answers from ITU documents with sources. {milo.persona} turns meetings into actions. {rae.persona}{" "}
        drafts reports with page references. You check, decide and send.
      </p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Link href={ada.href} className="inline-flex min-h-12 items-center gap-2.5 rounded-2xl bg-accent px-6 font-semibold text-brand-900 hover:brightness-110">
          Ask {ada.persona} a question
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
            <path d="M5 12h14M13 6l6 6-6 6" />
          </svg>
        </Link>
        <a href="#agents" className="inline-flex min-h-12 items-center rounded-2xl border border-white/25 px-6 font-semibold hover:bg-white/5">
          Meet the team
        </a>
      </div>
    </div>
  );
}
