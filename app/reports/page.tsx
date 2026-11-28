"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { Suspense, useEffect, useRef, useState } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { AgentAvatar } from "@/components/AgentAvatar";
import { AgentHeader } from "@/components/AgentHeader";
import { AgentThinking } from "@/components/AgentThinking";
import { CopyButton } from "@/components/CopyButton";
import { Sidebar } from "@/components/Sidebar";
import { agentById } from "@/lib/agents-ui";
import type { DocumentInfo } from "@/lib/documents";
import { loadHistory, newConversationId, saveHistory } from "@/lib/history-client";
import { LANGUAGES, MAX_DOCUMENT_CHARS, REPORT_TYPES, type Language, type ReportType } from "@/lib/report";

type Meta = { title: string; url: string; pages: string; totalPages: number; truncated: boolean };
type ReportHistory = { type: ReportType; language: Language; audience: string; meta: Meta; report: string };

/** Turn "(p. 12)" into a link that opens the PDF at page 12. */
function linkPages(markdown: string, url: string): string {
  if (!url) return markdown;
  return markdown.replace(/\(p\.\s?(\d+)\)/g, (_, page) => `([p. ${page}](${url}#page=${page}))`);
}

function download(filename: string, text: string) {
  const blob = new Blob([text], { type: "text/markdown;charset=utf-8" });
  const link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.download = filename;
  link.click();
  URL.revokeObjectURL(link.href);
}

export default function ReportDrafterPage() {
  // useSearchParams (the ?c= of a saved report) needs a Suspense boundary.
  return (
    <Suspense>
      <ReportDrafter />
    </Suspense>
  );
}

function ReportDrafter() {
  const [documents, setDocuments] = useState<DocumentInfo[] | null>(null);
  const [mode, setMode] = useState<"library" | "upload">("library");
  const [title, setTitle] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const [type, setType] = useState<ReportType>("executive-summary");
  const [language, setLanguage] = useState<Language>("English");
  const [audience, setAudience] = useState("");

  const [report, setReport] = useState("");
  const [meta, setMeta] = useState<Meta | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [showForm, setShowForm] = useState(true);
  const abortRef = useRef<AbortController | null>(null);
  const rae = agentById("reports");

  // History: id of the open report, and the ?c= in the URL.
  const router = useRouter();
  const pathname = usePathname();
  const openId = useSearchParams().get("c");
  const reportId = useRef("");

  // Open a saved report when the URL has ?c=<id>.
  useEffect(() => {
    if (!openId || openId === reportId.current) return;
    reportId.current = openId;
    loadHistory<ReportHistory>(openId).then((item) => {
      if (!item) return;
      const { data } = item;
      setType(data.type);
      setLanguage(data.language);
      setAudience(data.audience);
      setMeta(data.meta);
      setReport(data.report);
      setError("");
      setShowForm(false);
    });
  }, [openId]);

  useEffect(() => {
    fetch("/api/documents")
      .then((res) => (res.ok ? res.json() : []))
      .then(setDocuments)
      .catch(() => setDocuments([]));
  }, []);

  const selected = documents?.find((d) => d.title === title);
  const ready = !loading && (mode === "library" ? Boolean(title) : Boolean(file));

  async function generate() {
    if (!ready) return;
    const form = new FormData();
    form.set("type", type);
    form.set("language", language);
    form.set("audience", audience);
    if (mode === "upload" && file) form.set("file", file);
    else form.set("title", title);

    const controller = new AbortController();
    abortRef.current = controller;
    setReport("");
    setMeta(null);
    setError("");
    setLoading(true);
    setShowForm(false);

    try {
      const res = await fetch("/api/report", { method: "POST", body: form, signal: controller.signal });
      if (!res.ok || !res.body) throw new Error((await res.text()) || "Something went wrong.");
      const docMeta: Meta = {
        title: decodeURIComponent(res.headers.get("x-doc-title") ?? ""),
        url: decodeURIComponent(res.headers.get("x-doc-url") ?? ""),
        pages: res.headers.get("x-doc-pages") ?? "",
        totalPages: Number(res.headers.get("x-doc-total-pages") ?? 0),
        truncated: res.headers.get("x-doc-truncated") === "true",
      };
      setMeta(docMeta);

      // Read the report as it is written, piece by piece.
      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      let full = "";
      for (;;) {
        const { done, value } = await reader.read();
        if (done) break;
        full += decoder.decode(value, { stream: true });
        setReport(full);
      }

      // Save the finished report in the history (each report is a new item).
      if (full.trim()) {
        const id = newConversationId();
        reportId.current = id;
        saveHistory(id, "reports", `${REPORT_TYPES[type].label} – ${docMeta.title}`, {
          type,
          language,
          audience,
          meta: docMeta,
          report: full,
        } satisfies ReportHistory);
        router.replace(`${pathname}?c=${id}`);
      }
    } catch (e) {
      if ((e as Error).name !== "AbortError") setError((e as Error).message);
    } finally {
      setLoading(false);
      abortRef.current = null;
    }
  }

  function reset() {
    abortRef.current?.abort();
    setReport("");
    setMeta(null);
    setError("");
    setShowForm(true);
    reportId.current = "";
    router.replace(pathname);
  }

  const fileName = `${(meta?.title || "report").replace(/\.[a-z]+$/i, "").replace(/[^\w-]+/g, "-").slice(0, 60)}-${type}.md`;

  return (
    <div className="flex h-screen">
      <Sidebar onNew={reset} newLabel="+ New report" />

      <div className="flex min-w-0 flex-1 flex-col">
        <AgentHeader agentId="reports" subtitle="A first draft of a report from one document, with page references" />

        <main className="flex-1 overflow-y-auto">
          <div className="mx-auto w-full max-w-3xl space-y-5 px-4 py-8">
            {showForm ? (
              <section className="space-y-6 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                <div>
                  <div className="mb-5 flex items-center gap-4 border-b border-slate-100 pb-5">
                    <span className="hidden shrink-0 sm:block">
                      <AgentAvatar {...rae.look} mood="wave" size={84} />
                    </span>
                    <p className="font-display text-2xl font-bold text-brand-900">
                      Pick a document, {rae.persona} writes the first draft
                    </p>
                  </div>
                  <h2 className="text-xl font-semibold text-brand-900">1. Choose a document</h2>
                  <div className="mt-3 inline-flex rounded-lg border border-slate-300 p-0.5 text-sm">
                    {(["library", "upload"] as const).map((m) => (
                      <button
                        key={m}
                        type="button"
                        onClick={() => setMode(m)}
                        className={`rounded-md px-3 py-1.5 ${mode === m ? "bg-brand-700 text-white" : "text-slate-600 hover:bg-slate-50"}`}
                      >
                        {m === "library" ? "ITU documents" : "Upload a file"}
                      </button>
                    ))}
                  </div>

                  {mode === "library" ? (
                    <div className="mt-3">
                      <select
                        value={title}
                        onChange={(e) => setTitle(e.currentTarget.value)}
                        className="w-full rounded-xl border border-slate-300 bg-white p-2.5 text-sm outline-none focus:border-brand-600"
                      >
                        <option value="">
                          {documents === null ? "Loading…" : documents.length ? "Select a document…" : "No document: run make ingest"}
                        </option>
                        {documents?.map((d) => (
                          <option key={d.title} value={d.title}>
                            {d.title} ({d.pages} pages)
                          </option>
                        ))}
                      </select>
                      {selected && selected.characters > MAX_DOCUMENT_CHARS && (
                        <p className="mt-2 text-xs text-amber-700">
                          Long document: only the first part (about{" "}
                          {Math.round((MAX_DOCUMENT_CHARS / selected.characters) * 100)}%) will be used.
                        </p>
                      )}
                    </div>
                  ) : (
                    <div className="mt-3">
                      <input
                        type="file"
                        accept=".pdf,.txt,.md,application/pdf,text/plain"
                        onChange={(e) => setFile(e.currentTarget.files?.[0] ?? null)}
                        className="block w-full text-sm text-slate-600 file:mr-3 file:rounded-lg file:border-0 file:bg-brand-50 file:px-3 file:py-2 file:text-sm file:font-medium file:text-brand-700 hover:file:bg-brand-100"
                      />
                      <p className="mt-2 text-xs text-slate-500">
                        PDF with text (not scanned) or .txt, max 15 MB. Do not upload confidential documents.
                      </p>
                    </div>
                  )}
                </div>

                <div>
                  <h2 className="text-xl font-semibold text-brand-900">2. Choose the report</h2>
                  <div className="mt-3 grid gap-3 sm:grid-cols-3">
                    {(Object.keys(REPORT_TYPES) as ReportType[]).map((key) => (
                      <button
                        key={key}
                        type="button"
                        onClick={() => setType(key)}
                        className={`rounded-xl border p-3 text-left text-sm transition ${
                          type === key ? "border-brand-600 bg-brand-50 ring-1 ring-brand-600" : "border-slate-200 hover:border-brand-600"
                        }`}
                      >
                        <span className="font-medium text-brand-900">{REPORT_TYPES[key].label}</span>
                        <p className="mt-0.5 text-xs text-slate-500">{REPORT_TYPES[key].hint}</p>
                      </button>
                    ))}
                  </div>
                  <div className="mt-3 grid gap-3 sm:grid-cols-[160px_1fr]">
                    <select
                      value={language}
                      onChange={(e) => setLanguage(e.currentTarget.value as Language)}
                      className="rounded-xl border border-slate-300 bg-white p-2.5 text-sm outline-none focus:border-brand-600"
                    >
                      {LANGUAGES.map((l) => (
                        <option key={l}>{l}</option>
                      ))}
                    </select>
                    <input
                      value={audience}
                      onChange={(e) => setAudience(e.currentTarget.value)}
                      maxLength={200}
                      placeholder="Audience (optional), e.g. new staff in the IT department"
                      className="rounded-xl border border-slate-300 p-2.5 text-sm outline-none focus:border-brand-600"
                    />
                  </div>
                </div>

                <div className="flex items-center justify-end gap-3">
                  <span className="text-xs text-slate-400">Takes about 30 seconds for a long document.</span>
                  <button
                    type="button"
                    onClick={generate}
                    disabled={!ready}
                    className="min-h-11 rounded-xl bg-brand-900 px-5 text-sm font-semibold text-white hover:bg-navy-800 disabled:opacity-40"
                  >
                    Write the draft
                  </button>
                </div>
              </section>
            ) : (
              <>
                <div className="flex flex-wrap items-center gap-2">
                  <div className="mr-auto min-w-0">
                    <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
                      {REPORT_TYPES[type].label} · {language}
                    </p>
                    <p className="truncate text-sm text-slate-600">{meta?.title ?? (mode === "upload" ? file?.name : title)}</p>
                  </div>
                  <div className="flex shrink-0 gap-2">
                  {loading ? (
                    <button
                      onClick={() => abortRef.current?.abort()}
                      className="rounded-lg bg-slate-200 px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-300"
                    >
                      Stop
                    </button>
                  ) : (
                    <>
                      <button
                        onClick={() => setShowForm(true)}
                        className="rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-medium text-slate-600 hover:bg-slate-50"
                      >
                        Change options
                      </button>
                      {report && <CopyButton text={report} label="Copy Markdown" />}
                      {report && (
                        <button
                          onClick={() => download(fileName, report)}
                          className="rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-medium text-slate-600 hover:bg-slate-50"
                        >
                          Download .md
                        </button>
                      )}
                    </>
                  )}
                  </div>
                </div>

                {meta && (
                  <div
                    className={`rounded-lg px-4 py-2.5 text-xs ${
                      meta.truncated ? "bg-amber-50 text-amber-800 ring-1 ring-amber-200" : "bg-brand-50 text-brand-900"
                    }`}
                  >
                    {meta.pages !== "-"
                      ? `Based on pages ${meta.pages.replace("-", "–")} of ${meta.totalPages}.`
                      : "Based on the whole file."}{" "}
                    {meta.truncated && "The document is long: the end was not read, so the draft may miss information."}{" "}
                    {meta.url && "Page references open the PDF at the right page."}
                  </div>
                )}

                {error && (
                  <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">{error}</div>
                )}

                {loading && !report && (
                  <AgentThinking
                    agentId="reports"
                    title={`${rae.persona} is reading the document…`}
                    steps={["Reading every page", "Picking the key messages", "Writing the draft with page references"]}
                  />
                )}

                <article className="answer rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                  {report ? (
                    <ReactMarkdown
                      remarkPlugins={[remarkGfm]}
                      components={{
                        a: ({ href, children }) => (
                          <a href={href} target="_blank" rel="noreferrer" className="text-brand-600 underline">
                            {children}
                          </a>
                        ),
                      }}
                    >
                      {linkPages(report, meta?.url ?? "")}
                    </ReactMarkdown>
                  ) : (
                    !error && <p className="text-sm text-slate-500">The draft will appear here.</p>
                  )}
                </article>
                {!loading && report && (
                  <p className="text-center text-xs text-slate-400">
                    This is a draft written by AI. Check every fact against the source before using it.
                  </p>
                )}
              </>
            )}
          </div>
        </main>
      </div>
    </div>
  );
}
