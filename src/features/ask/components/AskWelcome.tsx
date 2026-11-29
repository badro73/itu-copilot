import { agentById } from "@/shared/agents/agents";
import { AgentAvatar } from "@/shared/ui/AgentAvatar";
import { EXAMPLE_QUESTIONS } from "../lib/examples";

export function AskWelcome({ onAsk }: { onAsk: (question: string) => void }) {
  const ada = agentById("ask");
  return (
    <div className="pt-4 text-center">
      <div className="enter relative mx-auto w-fit">
        <AgentAvatar {...ada.look} mood="wave" size={170} label={`${ada.persona}, ${ada.name}`} />
        <div className="bubble absolute -right-48 top-4 hidden w-52 rounded-2xl rounded-bl-sm border border-slate-200 bg-white px-4 py-3 text-left text-sm text-brand-900 shadow-lg sm:block">
          Hi, I&apos;m {ada.persona}! I answer only from ITU documents.
        </div>
      </div>
      <h2 className="mt-4 font-display text-3xl font-bold text-brand-900">How can I help you today?</h2>
      <p className="mx-auto mt-2 max-w-md text-slate-500">
        Ask about ITU strategy, study groups, governance or AI. Every answer cites the documents it comes from.
      </p>
      <div className="mt-8 grid gap-3 text-left sm:grid-cols-2">
        {EXAMPLE_QUESTIONS.map(({ label, question }) => (
          <button key={question} type="button" onClick={() => onAsk(question)} className="lift rounded-2xl border border-slate-200 bg-white p-4 text-sm">
            <span className="text-xs font-semibold uppercase tracking-wide text-brand-600">{label}</span>
            <p className="mt-1 text-slate-700">{question}</p>
          </button>
        ))}
      </div>
    </div>
  );
}
