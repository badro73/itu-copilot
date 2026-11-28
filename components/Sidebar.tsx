import { AGENTS } from "@/lib/agents-ui";

export function Sidebar({ onNewChat }: { onNewChat: () => void }) {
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

      <div className="px-4 py-4">
        <button
          onClick={onNewChat}
          className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
        >
          + New conversation
        </button>
      </div>

      <nav className="flex-1 space-y-1 px-3">
        <p className="px-2 pb-1 text-xs font-semibold uppercase tracking-wide text-slate-400">Agents</p>
        {AGENTS.map((agent) => {
          const live = agent.status === "live";
          return (
            <div
              key={agent.id}
              className={`rounded-lg px-3 py-2.5 ${
                live ? "bg-brand-50 ring-1 ring-brand-100" : "opacity-60"
              }`}
            >
              <div className="flex items-center justify-between">
                <span className={`text-sm font-medium ${live ? "text-brand-900" : "text-slate-600"}`}>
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
            </div>
          );
        })}
      </nav>

      <div className="border-t border-slate-200 px-5 py-4 text-xs leading-relaxed text-slate-500">
        Uses public ITU documents only. Answers can be wrong: always check the sources. No personal
        data is stored. Not an official ITU product.
      </div>
    </aside>
  );
}
