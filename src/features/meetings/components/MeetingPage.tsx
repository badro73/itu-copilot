"use client";

import { AgentWorkspace } from "@/features/workspace/AgentWorkspace";
import { useMeetingAnalysis } from "../hooks/useMeetingAnalysis";
import { MeetingResult } from "./MeetingResult";
import { NotesForm } from "./NotesForm";

export function MeetingPage() {
  const meeting = useMeetingAnalysis();

  return (
    <AgentWorkspace
      agentId="meetings"
      subtitle="From meeting notes to decisions, actions and a follow-up email"
      newLabel="+ New meeting"
      onNew={meeting.startOver}
    >
      <div className="mx-auto w-full max-w-3xl space-y-5 px-4 py-8">
        {meeting.editing ? (
          <NotesForm
            notes={meeting.notes}
            status={meeting.status}
            busy={meeting.analysis.isLoading}
            onChange={meeting.setNotes}
            onAnalyse={meeting.analyse}
          />
        ) : (
          <MeetingResult
            result={meeting.result}
            isLoading={meeting.analysis.isLoading}
            failed={Boolean(meeting.analysis.error)}
            onStop={meeting.analysis.stop}
            onEdit={meeting.edit}
          />
        )}
      </div>
    </AgentWorkspace>
  );
}
