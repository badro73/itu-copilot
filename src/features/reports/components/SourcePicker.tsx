"use client";

import { useState } from "react";
import type { DocumentInfo } from "@/shared/knowledge/document-info";
import { FILE_TOO_BIG, isTooBig, MAX_UPLOAD_MB } from "@/shared/reports/report-options";
import { readableShare } from "../lib/document-share";
import type { ReportSettings, SourceMode } from "../lib/report-settings";

type Props = {
  settings: ReportSettings;
  documents: DocumentInfo[] | null;
  onChange: (patch: Partial<ReportSettings>) => void;
};

const MODES: { id: SourceMode; label: string }[] = [
  { id: "library", label: "ITU documents" },
  { id: "upload", label: "Upload a file" },
];

function placeholder(documents: DocumentInfo[] | null): string {
  if (documents === null) return "Loading…";
  return documents.length ? "Select a document…" : "No document: run make ingest";
}

function LibraryPicker({ settings, documents, onChange }: Props) {
  const selected = documents?.find((document) => document.title === settings.title);
  const share = selected ? readableShare(selected.characters) : null;
  return (
    <div className="mt-3">
      <label htmlFor="document" className="sr-only">
        ITU document
      </label>
      <select
        id="document"
        value={settings.title}
        onChange={(event) => onChange({ title: event.currentTarget.value })}
        className="w-full rounded-xl border border-slate-300 bg-white p-2.5 text-sm outline-none focus:border-brand-600"
      >
        <option value="">{placeholder(documents)}</option>
        {documents?.map((document) => (
          <option key={document.title} value={document.title}>
            {document.title} ({document.pages} pages)
          </option>
        ))}
      </select>
      {share && <p className="mt-2 text-xs text-amber-800">Long document: only the first part (about {share}%) will be used.</p>}
    </div>
  );
}

function UploadPicker({ onChange }: Pick<Props, "onChange">) {
  const [tooBig, setTooBig] = useState(false);

  function pick(file: File | null) {
    const rejected = Boolean(file && isTooBig(file));
    setTooBig(rejected);
    onChange({ file: rejected ? null : file });
  }

  return (
    <div className="mt-3">
      <label htmlFor="upload" className="sr-only">
        File
      </label>
      <input
        id="upload"
        type="file"
        accept=".pdf,.txt,.md,application/pdf,text/plain"
        onChange={(event) => pick(event.currentTarget.files?.[0] ?? null)}
        className="block w-full text-sm text-slate-600 file:mr-3 file:rounded-lg file:border-0 file:bg-brand-50 file:px-3 file:py-2 file:text-sm file:font-medium file:text-brand-700 hover:file:bg-brand-100"
      />
      {tooBig && <p role="alert" className="mt-2 text-xs text-red-700">{FILE_TOO_BIG}</p>}
      <p className="mt-2 text-xs text-slate-500">
        PDF with text (not scanned) or .txt, max {MAX_UPLOAD_MB} MB. Do not upload confidential documents.
      </p>
    </div>
  );
}

export function SourcePicker(props: Props) {
  const { settings, onChange } = props;
  return (
    <div>
      <h2 className="text-xl font-semibold text-brand-900">1. Choose a document</h2>
      <div className="mt-3 inline-flex rounded-lg border border-slate-300 p-0.5 text-sm">
        {MODES.map((mode) => (
          <button
            key={mode.id}
            type="button"
            aria-pressed={settings.mode === mode.id}
            onClick={() => onChange({ mode: mode.id })}
            className={`rounded-md px-3 py-1.5 ${settings.mode === mode.id ? "bg-brand-700 text-white" : "text-slate-600 hover:bg-slate-50"}`}
          >
            {mode.label}
          </button>
        ))}
      </div>
      {settings.mode === "library" ? <LibraryPicker {...props} /> : <UploadPicker onChange={onChange} />}
    </div>
  );
}
