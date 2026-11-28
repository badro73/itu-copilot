"use client";

import { experimental_useObject as useObject } from "@ai-sdk/react";
import { useRef, useState } from "react";
import { CopyButton } from "@/components/CopyButton";
import { Sidebar } from "@/components/Sidebar";
import { SAMPLE_MEETING } from "@/lib/meeting-sample";
import { meetingToMarkdown } from "@/lib/meeting-markdown";
import { MAX_NOTES_CHARS, meetingSchema } from "@/lib/meeting-schema";

function Card({ title, children, action }: { title: string; children: React.ReactNode; action?: React.ReactNode }) {
  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="mb-3 flex items-center justify-between">
        <h3 className="text-xs font-semibold uppercase tracking-wide text-slate-500">{title}</h3>
        {action}
      </div>
      {children}
    </section>
  );
}

function Missing({ value }: { value?: string }) {
  if (!value) return <span className="text-slate-300">…</span>;
  if (value.toLowerCase() === "not stated") {
    return <span className="rounded bg-amber-50 px-1.5 py-0.5 text-xs text-amber-700">Not stated</span>;
  }
  return <>{value}</>;
}

function BulletList({ items, empty }: { items?: Array<string | undefined>; empty: string }) {
  const clean = (items ?? []).filter(Boolean) as string[];
  if (clean.length === 0) return <p className="text-sm text-slate-400">{empty}</p>;
  return (
    <ul className="list-disc space-y-1.5 pl-5 text-slate-700">
      {clean.map((item, i) => (
        <li key={i}>{item}</li>
      ))}
    </ul>
  );
}

export default function MeetingAssistantPage() {
  const [notes, setNotes] = useState("");
  const [editing, setEditing] = useState(true);
  const fileRef = useRef<HTMLInputElement>(null);
  const { object, submit, isLoading, stop, error, clear } = useObject({
    api: "/api/meeting",
    schema: meetingSchema,
  });

  const tooLong = notes.length > MAX_NOTES_CHARS;
  const canAnalyse = notes.trim().length >= 20 && !tooLong && !isLoading;

  function analyse() {
    if (!canAnalyse) return;
    setEditing(false);
    submit({ notes });
  }

  function reset() {
    stop();
    clear();
    setNotes("");
    setEditing(true);
  }

  async function loadFile(file: File) {
    setNotes(await file.text());
  }

  return (
    <div className="flex h-screen">
      <Sidebar onNew={reset} newLabel="+ New meeting" />

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="flex items-center justify-between border-b border-slate-200 bg-white px-6 py-3">
          <div>
            <h1 className="font-semibold text-brand-900">Meeting Assistant</h1>
            <p className="text-xs text-slate-500">From meeting notes to decisions, actions and a follow-up email</p>
          </div>
          <span className="rounded-full bg-amber-50 px-2.5 py-1 text-xs font-medium text-amber-700 ring-1 ring-amber-200">
            Demo
          </span>
        </header>

        <main className="flex-1 overflow-y-auto">
          <div className="mx-auto w-full max-w-3xl space-y-5 px-4 py-8">
            {editing ? (
              <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                <h2 className="text-xl font-semibold text-brand-900">Paste your meeting notes</h2>
                <p className="mt-1 text-sm text-slate-500">
                  Rough notes or a transcript (for example from Teams). The assistant only uses what is
                  written: missing owners or deadlines are marked “Not stated”.
                </p>
                <textarea
                  value={notes}
                  onChange={(e) => setNotes(e.currentTarget.value)}
                  placeholder="Present: … / Discussed: … / Agreed: … / Next steps: …"
                  rows={14}
                  className="mt-4 w-full resize-y rounded-xl border border-slate-300 p-3 font-mono text-sm outline-none focus:border-brand-600"
                />
                <div className="mt-3 flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setNotes(SAMPLE_MEETING)}
                    className="rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-700 hover:bg-slate-50"
                  >
                    Load an example
                  </button>
                  <button
                    type="button"
                    onClick={() => fileRef.current?.click()}
                    className="rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-700 hover:bg-slate-50"
                  >
                    Open a .txt file
                  </button>
                  <input
                    ref={fileRef}
                    type="file"
                    accept=".txt,.md,.vtt,text/plain"
                    className="hidden"
                    onChange={(e) => {
                      const file = e.currentTarget.files?.[0];
                      if (file) loadFile(file);
                      e.currentTarget.value = "";
                    }}
                  />
                  <span className={`ml-auto text-xs ${tooLong ? "text-red-600" : "text-slate-400"}`}>
                    {notes.length.toLocaleString("en")} / {MAX_NOTES_CHARS.toLocaleString("en")} characters
                  </span>
                  <button
                    type="button"
                    onClick={analyse}
                    disabled={!canAnalyse}
                    className="rounded-xl bg-brand-700 px-4 py-2 text-sm font-medium text-white hover:bg-brand-900 disabled:opacity-40"
                  >
                    Analyse
                  </button>
                </div>
              </section>
            ) : (
              <>
                <div className="flex flex-wrap items-center gap-2">
                  <h2 className="mr-auto text-xl font-semibold text-brand-900">
                    {object?.title ?? (isLoading ? "Reading the notes…" : "Meeting summary")}
                  </h2>
                  {isLoading ? (
                    <button
                      onClick={() => stop()}
                      className="rounded-lg bg-slate-200 px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-300"
                    >
                      Stop
                    </button>
                  ) : (
                    <>
                      <button
                        onClick={() => setEditing(true)}
                        className="rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-medium text-slate-600 hover:bg-slate-50"
                      >
                        Edit notes
                      </button>
                      {object && <CopyButton text={meetingToMarkdown(object)} label="Copy as Markdown" />}
                    </>
                  )}
                </div>

                {error && (
                  <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
                    Something went wrong. Check that the API key is set, then try again.
                  </div>
                )}

                <Card title="Summary">
                  <p className="leading-relaxed text-slate-700">
                    {object?.summary ?? <span className="text-slate-300">…</span>}
                  </p>
                </Card>

                <Card title="Decisions">
                  <BulletList items={object?.decisions} empty={isLoading ? "…" : "No clear decision in the notes."} />
                </Card>

                <Card title={`Action items${object?.actions?.length ? ` (${object.actions.length})` : ""}`}>
                  {object?.actions?.length ? (
                    <div className="overflow-x-auto">
                      <table className="w-full text-left text-sm">
                        <thead className="text-xs uppercase text-slate-400">
                          <tr>
                            <th className="pb-2 pr-4 font-medium">Task</th>
                            <th className="pb-2 pr-4 font-medium">Owner</th>
                            <th className="pb-2 font-medium">Due</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100 text-slate-700">
                          {object.actions.map((action, i) => (
                            <tr key={i} className="align-top">
                              <td className="py-2 pr-4">{action?.task ?? "…"}</td>
                              <td className="py-2 pr-4 whitespace-nowrap">
                                <Missing value={action?.owner} />
                              </td>
                              <td className="py-2 whitespace-nowrap">
                                <Missing value={action?.due} />
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  ) : (
                    <p className="text-sm text-slate-400">{isLoading ? "…" : "No action item in the notes."}</p>
                  )}
                </Card>

                <Card title="Open questions">
                  <BulletList items={object?.openQuestions} empty={isLoading ? "…" : "Nothing left open."} />
                </Card>

                <Card
                  title="Follow-up email (draft)"
                  action={
                    object?.followUpEmail?.body && !isLoading ? (
                      <CopyButton
                        text={`Subject: ${object.followUpEmail.subject ?? ""}\n\n${object.followUpEmail.body}`}
                        label="Copy email"
                      />
                    ) : undefined
                  }
                >
                  <p className="text-sm font-medium text-slate-800">
                    {object?.followUpEmail?.subject ?? <span className="text-slate-300">…</span>}
                  </p>
                  <p className="mt-2 whitespace-pre-wrap text-sm leading-relaxed text-slate-700">
                    {object?.followUpEmail?.body}
                  </p>
                  <p className="mt-3 text-xs text-slate-400">Review before sending: it is a draft, nothing is sent automatically.</p>
                </Card>
              </>
            )}
          </div>
        </main>
      </div>
    </div>
  );
}
