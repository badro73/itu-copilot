import { agentById } from "@/shared/agents/agents";
import { AgentAvatar } from "@/shared/ui/AgentAvatar";
import { AccessForm } from "./AccessForm";

export function AccessPage() {
  const ada = agentById("ask");
  return (
    <main className="flex min-h-screen items-center justify-center bg-brand-900 px-4">
      <div className="w-full max-w-sm rounded-3xl bg-white p-8 shadow-xl">
        <div className="flex justify-center">
          <AgentAvatar {...ada.look} mood="wave" size={110} />
        </div>
        <h1 className="mt-3 text-center font-display text-2xl font-bold text-brand-900">ITU Copilot</h1>
        <p className="mt-1 mb-6 text-center text-sm text-slate-500">
          Private demo. Enter the access code you received.
        </p>
        <AccessForm />
      </div>
    </main>
  );
}
