"use client";

import { agentById } from "@/shared/agents/agents";
import { Button } from "@/shared/ui/Button";
import { useComposer } from "../hooks/useComposer";

type Props = { busy: boolean; onAsk: (question: string) => void; onStop: () => void };

export function AskComposer({ busy, onAsk, onStop }: Props) {
  const composer = useComposer(busy, onAsk);
  const ada = agentById("ask");

  return (
    <div className="border-t border-slate-200 bg-white px-4 py-4">
      <form
        onSubmit={composer.onSubmit}
        className="mx-auto flex w-full max-w-3xl items-end gap-2 rounded-2xl border border-slate-300 bg-white p-2 shadow-sm focus-within:border-brand-600"
      >
        <label htmlFor="question" className="sr-only">
          Question
        </label>
        <textarea
          id="question"
          rows={1}
          value={composer.input}
          placeholder={`Ask ${ada.persona} about ITU strategy, study groups, governance…`}
          onChange={(event) => composer.setInput(event.currentTarget.value)}
          onKeyDown={composer.onKeyDown}
          className="max-h-40 flex-1 resize-none bg-transparent px-2 py-2 outline-none"
        />
        {busy ? (
          <Button variant="stop" onClick={onStop} className="min-h-11 px-4 text-sm">
            Stop
          </Button>
        ) : (
          <Button type="submit" disabled={!composer.canSend}>
            Ask
          </Button>
        )}
      </form>
      <p className="mx-auto mt-2 max-w-3xl text-center text-xs text-slate-500">
        Enter to send · Shift + Enter for a new line · Answers can be wrong: check the sources.
      </p>
    </div>
  );
}
