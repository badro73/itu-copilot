"use client";

import { AgentWorkspace } from "@/features/workspace/AgentWorkspace";
import { useDocuments } from "../hooks/useDocuments";
import { useReportDraft } from "../hooks/useReportDraft";
import { useReportSettings } from "../hooks/useReportSettings";
import { ReportForm } from "./ReportForm";
import { ReportView } from "./ReportView";

export function ReportPage() {
  const documents = useDocuments();
  const { settings, update } = useReportSettings();
  const draft = useReportDraft(update);
  const sourceTitle = settings.mode === "upload" ? (settings.file?.name ?? "") : settings.title;

  return (
    <AgentWorkspace
      agentId="reports"
      subtitle="A first draft of a report from one document, with page references"
      newLabel="+ New report"
      onNew={draft.startOver}
    >
      <div className="mx-auto w-full max-w-3xl space-y-5 px-4 py-8">
        {draft.showForm ? (
          <ReportForm
            settings={settings}
            documents={documents}
            busy={draft.loading}
            onChange={update}
            onSubmit={() => draft.generate(settings)}
          />
        ) : (
          <ReportView
            type={settings.type}
            language={settings.language}
            sourceTitle={sourceTitle}
            report={draft.report}
            meta={draft.meta}
            loading={draft.loading}
            error={draft.error}
            onStop={draft.stop}
            onChangeOptions={draft.changeOptions}
          />
        )}
      </div>
    </AgentWorkspace>
  );
}
