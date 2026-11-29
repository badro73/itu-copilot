"use client";

import { useRef } from "react";
import { MAX_NOTES_CHARS } from "@/shared/meetings/meeting-schema";
import { agentById } from "@/shared/agents/agents";
import { AgentAvatar } from "@/shared/ui/AgentAvatar";
import { Button } from "@/shared/ui/Button";
import type { NotesStatus } from "../lib/notes-status";
import { SAMPLE_MEETING } from "../lib/sample-meeting";

type Props = { notes: string; status: NotesStatus; busy: boolean; onChange: (notes: string) => void; onAnalyse: () => void };

function FileButton({ onLoad }: { onLoad: (text: string) => void }) {
  const input = useRef<HTMLInputElement>(null);
  return (
    <>
      <Button variant="secondary" onClick={() => input.current?.click()}>
        Open a .txt file
      </Button>
      <input
        ref={input}
        type="file"
        accept=".txt,.md,.vtt,text/plain"
        className="hidden"
        onChange={async (event) => {
          const file = event.currentTarget.files?.[0];
          event.currentTarget.value = "";
          if (file) onLoad(await file.text());
        }}
      />
    </>
  );
}

export function NotesForm({ notes, status, busy, onChange, onAnalyse }: Props) {
  const milo = agentById("meetings");
  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="flex items-center gap-4">
        <span className="hidden shrink-0 sm:block">
          <AgentAvatar {...milo.look} mood="wave" size={84} />
        </span>
        <h2 className="font-display text-2xl font-bold text-brand-900">Paste your meeting notes, {milo.persona} does the rest</h2>
      </div>
      <p className="mt-1 text-sm text-slate-500">
        Rough notes or a transcript (for example from Teams). The assistant only uses what is written: missing owners or
        deadlines are marked “Not stated”.
      </p>
      <label htmlFor="notes" className="sr-only">
        Meeting notes
      </label>
      <textarea
        id="notes"
        value={notes}
        onChange={(event) => onChange(event.currentTarget.value)}
        placeholder="Present: … / Discussed: … / Agreed: … / Next steps: …"
        rows={14}
        className="mt-4 w-full resize-y rounded-xl border border-slate-300 p-3 font-mono text-sm outline-none focus:border-brand-600"
      />
      <div className="mt-3 flex flex-wrap items-center gap-2">
        <Button variant="secondary" onClick={() => onChange(SAMPLE_MEETING)}>
          Load an example
        </Button>
        <FileButton onLoad={onChange} />
        <span className={`ml-auto text-xs ${status.tooLong ? "text-red-600" : "text-slate-500"}`}>
          {status.length.toLocaleString("en")} / {MAX_NOTES_CHARS.toLocaleString("en")} characters
        </span>
        <Button onClick={onAnalyse} disabled={!status.valid || busy}>
          Analyse
        </Button>
      </div>
    </section>
  );
}
