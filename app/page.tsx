import Link from "next/link";
import { AgentAvatar } from "@/components/AgentAvatar";
import { AGENTS, agentById } from "@/lib/agents-ui";

const TRUST = [
  {
    title: "Grounded in sources",
    text: "Only public ITU documents. Every answer can be checked.",
    icon: "M4 19.5A2.5 2.5 0 0 1 6.5 17H20V3H6.5A2.5 2.5 0 0 0 4 5.5zM8 7h8M8 11h6",
  },
  { title: "Never invents", text: "Missing owner, date or answer? The agent says it.", icon: "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 8v4M12 16h.01" },
  { title: "You stay in control", text: "Drafts only. Nothing is sent. History can be deleted.", icon: "M20 6L9 17l-5-5" },
];

/** Home page: the AI team, then one card per agent. */
export default function HomePage() {
  const ada = agentById("ask");
  const milo = agentById("meetings");
  const rae = agentById("reports");

  return (
    <div className="min-h-screen bg-[#f4f7fb]">
      {/* ---------- Hero ---------- */}
      <section className="relative overflow-hidden bg-brand-900 px-6 pb-16 text-white">
        <div aria-hidden className="absolute -right-40 -top-52 h-[760px] w-[760px] rounded-full border border-white/10" />
        <div aria-hidden className="absolute -right-10 -top-20 h-[520px] w-[520px] rounded-full border border-white/10" />

        <div className="relative mx-auto max-w-6xl">
          <nav aria-label="Main" className="flex flex-wrap items-center justify-between gap-4 py-5">
            <Link href="/" className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent font-display font-bold text-brand-900">
                IC
              </span>
              <span>
                <span className="block font-display text-[17px] font-bold">ITU Copilot</span>
                <span className="block text-[11px] uppercase tracking-[0.14em] text-slate-300">Internal AI assistants</span>
              </span>
            </Link>
            <div className="flex flex-wrap items-center gap-1 text-sm text-slate-200">
              <a href="#agents" className="rounded-lg px-3 py-2.5 hover:bg-white/5">Agents</a>
              <a href="#trust" className="rounded-lg px-3 py-2.5 hover:bg-white/5">How it works</a>
              <span className="ml-1.5 rounded-full border border-orange-300/50 px-3 py-1 text-xs font-semibold text-orange-300">
                Demo
              </span>
            </div>
          </nav>

          <div className="flex flex-wrap items-center gap-12 pt-8">
            <div className="enter min-w-0 flex-[1_1_420px]">
              <span className="inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-white/10 px-3.5 py-2 text-[13px] text-slate-200">
                <span className="relative inline-flex h-2 w-2">
                  <span className="live-ping absolute inset-0 rounded-full bg-emerald-400" />
                  <span className="relative h-2 w-2 rounded-full bg-emerald-400" />
                </span>
                {AGENTS.filter((a) => a.status === "live").length} agents online · public ITU documents
              </span>
              <h1 className="mt-5 font-display text-[clamp(40px,5.4vw,66px)] font-bold leading-[1.02] tracking-tight">
                Your AI team,
                <br />
                <span className="text-accent">ready for ITU work.</span>
              </h1>
              <p className="mt-5 max-w-lg text-lg leading-relaxed text-slate-300">
                {ada.persona} answers from ITU documents with sources. {milo.persona} turns meetings into actions.{" "}
                {rae.persona} drafts reports with page references. You check, decide and send.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  href={ada.href}
                  className="inline-flex min-h-12 items-center gap-2.5 rounded-2xl bg-accent px-6 font-semibold text-brand-900 hover:brightness-110"
                >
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

            {/* The stage: the three characters */}
            <div className="relative flex h-[300px] min-w-0 flex-[1_1_480px] items-end justify-center gap-1 sm:h-[400px]">
              <div aria-hidden className="absolute inset-x-[6%] bottom-0 h-16 rounded-[50%] bg-white/5" />
              <div className="bubble absolute left-[4%] top-0 max-w-[220px] sm:top-4 rounded-2xl rounded-bl-sm bg-white px-4 py-3 text-sm leading-snug text-brand-900 shadow-xl">
                Hi! Ask me anything about the ITU Constitution.
              </div>
              {[
                { agent: ada, mood: "wave" as const, size: 180, delay: "0.1s", lift: "" },
                { agent: milo, mood: "idle" as const, size: 210, delay: "0.25s", lift: "mb-4" },
                { agent: rae, mood: "thinking" as const, size: 180, delay: "0.4s", lift: "" },
              ].map(({ agent, mood, size, delay, lift }) => (
                <Link
                  key={agent.id}
                  href={agent.href}
                  className={`enter relative flex flex-col items-center ${lift}`}
                  style={{ animationDelay: delay }}
                >
                  <AgentAvatar {...agent.look} mood={mood} size={size} className="h-auto w-[27vw] sm:w-auto" />
                  <span className="mt-1.5 rounded-full bg-white/10 px-3 py-1 text-center text-[11px] font-semibold sm:text-[13px]">
                    {agent.persona} · {agent.name}
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ---------- Agents ---------- */}
      <section id="agents" className="mx-auto max-w-6xl px-6 pb-6 pt-16">
        <p className="text-[13px] font-semibold uppercase tracking-[0.14em] text-brand-600">Meet the team</p>
        <h2 className="mt-2.5 font-display text-4xl font-bold tracking-tight text-brand-900">
          Three agents, one rule: no source, no answer.
        </h2>
        <div className="mt-9 flex flex-wrap gap-6">
          {AGENTS.map((agent) => (
            <article
              key={agent.id}
              className="lift flex min-w-0 flex-[1_1_300px] flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white"
            >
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
                <Link
                  href={agent.href}
                  className="mt-auto inline-flex min-h-[46px] items-center justify-center rounded-xl bg-brand-900 font-semibold text-white hover:bg-navy-800"
                >
                  Open {agent.persona}
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* ---------- Trust ---------- */}
      <section id="trust" className="mx-auto max-w-6xl px-6 pb-16 pt-10">
        <div className="flex flex-wrap gap-5">
          {TRUST.map((item) => (
            <div key={item.title} className="flex flex-[1_1_260px] gap-3.5 rounded-2xl border border-slate-200 bg-white p-5">
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#0b6aa8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden className="shrink-0">
                <path d={item.icon} />
              </svg>
              <div>
                <h3 className="font-semibold text-brand-900">{item.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{item.text}</p>
              </div>
            </div>
          ))}
        </div>
        <p className="mt-10 text-center text-[13px] text-slate-500">
          Demo built by Badreddine BOUKHALFA on public ITU documents. Not an official ITU product.
        </p>
      </section>
    </div>
  );
}
