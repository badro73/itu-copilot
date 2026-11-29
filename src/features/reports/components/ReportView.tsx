import { REPORT_TYPES, type Language, type ReportMeta, type ReportType } from "@/shared/reports/report-options";
import { agentById } from "@/shared/agents/agents";
import { downloadText } from "@/shared/lib/download";
import { AgentThinking } from "@/shared/ui/AgentThinking";
import { Button } from "@/shared/ui/Button";
import { CopyButton } from "@/shared/ui/CopyButton";
import { ErrorNotice } from "@/shared/ui/ErrorNotice";
import { reportFileName } from "../lib/report-file-name";
import { ReportMarkdown } from "./ReportMarkdown";
import { ReportMetaBanner } from "./ReportMetaBanner";

const THINKING_STEPS = ["Reading every page", "Picking the key messages", "Writing the draft with page references"];

type Props = {
  type: ReportType;
  language: Language;
  sourceTitle: string;
  report: string;
  meta: ReportMeta | null;
  loading: boolean;
  error: string;
  onStop: () => void;
  onChangeOptions: () => void;
};

type ToolbarProps = Pick<Props, "report" | "loading" | "type" | "onStop" | "onChangeOptions"> & { title: string };

function Toolbar({ report, loading, type, title, onStop, onChangeOptions }: ToolbarProps) {
  if (loading) return <Button variant="stop" onClick={onStop}>Stop</Button>;
  return (
    <>
      <Button variant="small" onClick={onChangeOptions}>
        Change options
      </Button>
      {report && <CopyButton text={report} label="Copy Markdown" />}
      {report && (
        <Button variant="small" onClick={() => downloadText(reportFileName(title, type), report)}>
          Download .md
        </Button>
      )}
    </>
  );
}

export function ReportView({ type, language, sourceTitle, report, meta, loading, error, onStop, onChangeOptions }: Props) {
  const rae = agentById("reports");
  const title = meta?.title ?? sourceTitle;
  return (
    <>
      <div className="flex flex-wrap items-center gap-2">
        <div className="mr-auto min-w-0">
          <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
            {REPORT_TYPES[type].label} · {language}
          </p>
          <p className="truncate text-sm text-slate-600">{title}</p>
        </div>
        <div className="flex shrink-0 gap-2">
          <Toolbar report={report} loading={loading} type={type} title={title} onStop={onStop} onChangeOptions={onChangeOptions} />
        </div>
      </div>
      {meta && <ReportMetaBanner meta={meta} />}
      {error && <ErrorNotice>{error}</ErrorNotice>}
      {loading && !report && <AgentThinking agentId="reports" title={`${rae.persona} is reading the document…`} steps={THINKING_STEPS} />}
      <article className="answer rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        {report ? <ReportMarkdown report={report} url={meta?.url ?? ""} /> : !error && <p className="text-sm text-slate-500">The draft will appear here.</p>}
      </article>
      {!loading && report && (
        <p className="text-center text-xs text-slate-500">This is a draft written by AI. Check every fact against the source before using it.</p>
      )}
    </>
  );
}
