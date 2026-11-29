import type { DocumentInfo } from "@/shared/knowledge/document-info";
import { agentById } from "@/shared/agents/agents";
import { AgentAvatar } from "@/shared/ui/AgentAvatar";
import { Button } from "@/shared/ui/Button";
import { hasSource, type ReportSettings } from "../lib/report-settings";
import { ReportOptions } from "./ReportOptions";
import { SourcePicker } from "./SourcePicker";

type Props = {
  settings: ReportSettings;
  documents: DocumentInfo[] | null;
  busy: boolean;
  onChange: (patch: Partial<ReportSettings>) => void;
  onSubmit: () => void;
};

export function ReportForm({ settings, documents, busy, onChange, onSubmit }: Props) {
  const rae = agentById("reports");
  return (
    <section className="space-y-6 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="flex items-center gap-4 border-b border-slate-100 pb-5">
        <span className="hidden shrink-0 sm:block">
          <AgentAvatar {...rae.look} mood="wave" size={84} />
        </span>
        <p className="font-display text-2xl font-bold text-brand-900">Pick a document, {rae.persona} writes the first draft</p>
      </div>
      <SourcePicker settings={settings} documents={documents} onChange={onChange} />
      <ReportOptions settings={settings} onChange={onChange} />
      <div className="flex items-center justify-end gap-3">
        <span className="text-xs text-slate-500">Takes about 30 seconds for a long document.</span>
        <Button onClick={onSubmit} disabled={busy || !hasSource(settings)}>
          Write the draft
        </Button>
      </div>
    </section>
  );
}
