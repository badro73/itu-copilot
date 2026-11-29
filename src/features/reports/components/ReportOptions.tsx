import { LANGUAGES, MAX_AUDIENCE_CHARS, REPORT_TYPE_IDS, REPORT_TYPES, type Language } from "@/shared/reports/report-options";
import type { ReportSettings } from "../lib/report-settings";

type Props = { settings: ReportSettings; onChange: (patch: Partial<ReportSettings>) => void };

function ReportTypePicker({ settings, onChange }: Props) {
  return (
    <div className="mt-3 grid gap-3 sm:grid-cols-3">
      {REPORT_TYPE_IDS.map((type) => (
        <button
          key={type}
          type="button"
          aria-pressed={settings.type === type}
          onClick={() => onChange({ type })}
          className={`rounded-xl border p-3 text-left text-sm transition ${
            settings.type === type ? "border-brand-600 bg-brand-50 ring-1 ring-brand-600" : "border-slate-200 hover:border-brand-600"
          }`}
        >
          <span className="font-medium text-brand-900">{REPORT_TYPES[type].label}</span>
          <p className="mt-0.5 text-xs text-slate-500">{REPORT_TYPES[type].hint}</p>
        </button>
      ))}
    </div>
  );
}

function LanguageAndAudience({ settings, onChange }: Props) {
  return (
    <div className="mt-3 grid gap-3 sm:grid-cols-[160px_1fr]">
      <select
        aria-label="Language"
        value={settings.language}
        onChange={(event) => onChange({ language: event.currentTarget.value as Language })}
        className="rounded-xl border border-slate-300 bg-white p-2.5 text-sm outline-none focus:border-brand-600"
      >
        {LANGUAGES.map((language) => (
          <option key={language}>{language}</option>
        ))}
      </select>
      <input
        aria-label="Audience"
        value={settings.audience}
        onChange={(event) => onChange({ audience: event.currentTarget.value })}
        maxLength={MAX_AUDIENCE_CHARS}
        placeholder="Audience (optional), e.g. new staff in the IT department"
        className="rounded-xl border border-slate-300 p-2.5 text-sm outline-none focus:border-brand-600"
      />
    </div>
  );
}

export function ReportOptions(props: Props) {
  return (
    <div>
      <h2 className="text-xl font-semibold text-brand-900">2. Choose the report</h2>
      <ReportTypePicker {...props} />
      <LanguageAndAudience {...props} />
    </div>
  );
}
