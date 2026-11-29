import type { DeepPartial } from "ai";
import type { MeetingNotes } from "@/shared/meetings/meeting-schema";
import { agentById } from "@/shared/agents/agents";
import { AgentThinking } from "@/shared/ui/AgentThinking";
import { Button } from "@/shared/ui/Button";
import { CopyButton } from "@/shared/ui/CopyButton";
import { ErrorNotice } from "@/shared/ui/ErrorNotice";
import { meetingToMarkdown } from "../lib/meeting-markdown";
import { ActionTable } from "./ActionTable";
import { BulletList } from "./BulletList";
import { FollowUpEmail } from "./FollowUpEmail";
import { ResultCard } from "./ResultCard";

const THINKING_STEPS = ["Finding what was decided", "Listing who does what, by when", "Drafting the follow-up email"];

type Props = {
  result?: DeepPartial<MeetingNotes>;
  isLoading: boolean;
  failed: boolean;
  onStop: () => void;
  onEdit: () => void;
};

function Toolbar({ result, isLoading, onStop, onEdit }: Omit<Props, "failed">) {
  if (isLoading) return <Button variant="stop" onClick={onStop}>Stop</Button>;
  return (
    <>
      <Button variant="small" onClick={onEdit}>
        Edit notes
      </Button>
      {result && <CopyButton text={meetingToMarkdown(result)} label="Copy as Markdown" />}
    </>
  );
}

export function MeetingResult({ result, isLoading, failed, onStop, onEdit }: Props) {
  const milo = agentById("meetings");
  const waiting = (empty: string) => (isLoading ? "…" : empty);
  const actions = result?.actions ?? [];

  return (
    <>
      <div className="flex flex-wrap items-center gap-2">
        <h2 className="mr-auto text-xl font-semibold text-brand-900">
          {result?.title ?? (isLoading ? "Reading the notes…" : "Meeting summary")}
        </h2>
        <Toolbar result={result} isLoading={isLoading} onStop={onStop} onEdit={onEdit} />
      </div>
      {failed && <ErrorNotice>Something went wrong. Check that the API key is set, then try again.</ErrorNotice>}
      {isLoading && !result?.summary && (
        <AgentThinking agentId="meetings" title={`${milo.persona} is reading your notes…`} steps={THINKING_STEPS} />
      )}
      <ResultCard title="Summary">
        <p className="leading-relaxed text-slate-700">{result?.summary ?? <span className="text-slate-300">…</span>}</p>
      </ResultCard>
      <ResultCard title="Decisions">
        <BulletList items={result?.decisions} empty={waiting("No clear decision in the notes.")} />
      </ResultCard>
      <ResultCard title={`Action items${actions.length ? ` (${actions.length})` : ""}`}>
        {actions.length ? <ActionTable actions={actions} /> : <p className="text-sm text-slate-500">{waiting("No action item in the notes.")}</p>}
      </ResultCard>
      <ResultCard title="Open questions">
        <BulletList items={result?.openQuestions} empty={waiting("Nothing left open.")} />
      </ResultCard>
      <FollowUpEmail email={result?.followUpEmail} done={!isLoading} />
    </>
  );
}
