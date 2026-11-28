"use client";

import { useChat } from "@ai-sdk/react";
import { DefaultChatTransport } from "ai";
import { useState } from "react";
import { SourceList } from "@/components/SourceList";

const EXAMPLES = [
  "What are ITU's strategic goals?",
  "What does ITU do on artificial intelligence?",
  "How are ITU-T Recommendations approved?",
];

export default function AskItuPage() {
  const [input, setInput] = useState("");
  const { messages, sendMessage, status, error } = useChat({
    transport: new DefaultChatTransport({ api: "/api/ask" }),
  });
  const busy = status === "submitted" || status === "streaming";

  function ask(question: string) {
    if (!question.trim() || busy) return;
    sendMessage({ text: question });
    setInput("");
  }

  return (
    <main className="mx-auto flex min-h-screen w-full max-w-3xl flex-col px-4 py-8">
      <header className="mb-6">
        <h1 className="text-2xl font-semibold text-sky-900">Ask ITU AI</h1>
        <p className="text-zinc-600">
          Questions answered from public ITU documents, with sources.
        </p>
      </header>

      <section className="flex-1 space-y-4">
        {messages.length === 0 && (
          <div className="space-y-2">
            <p className="text-sm text-zinc-500">Try a question:</p>
            {EXAMPLES.map((example) => (
              <button
                key={example}
                onClick={() => ask(example)}
                className="block rounded-lg border border-zinc-200 px-3 py-2 text-left text-sm hover:bg-zinc-50"
              >
                {example}
              </button>
            ))}
          </div>
        )}

        {messages.map((message) => (
          <div
            key={message.id}
            className={
              message.role === "user"
                ? "ml-auto max-w-[80%] rounded-lg bg-sky-800 px-4 py-2 text-white"
                : "rounded-lg border border-zinc-200 bg-white px-4 py-3"
            }
          >
            <div className="whitespace-pre-wrap">
              {message.parts.map((part, i) =>
                part.type === "text" ? <span key={i}>{part.text}</span> : null,
              )}
            </div>
            {message.role === "assistant" && <SourceList message={message} />}
          </div>
        ))}

        {status === "submitted" && <p className="text-sm text-zinc-500">Searching ITU documents…</p>}
        {error && <p className="text-sm text-red-600">Something went wrong. Please try again.</p>}
      </section>

      <form
        className="sticky bottom-0 mt-6 flex gap-2 bg-white py-3"
        onSubmit={(e) => {
          e.preventDefault();
          ask(input);
        }}
      >
        <input
          className="flex-1 rounded-lg border border-zinc-300 px-3 py-2"
          value={input}
          placeholder="Ask a question about ITU…"
          onChange={(e) => setInput(e.currentTarget.value)}
        />
        <button
          type="submit"
          disabled={busy}
          className="rounded-lg bg-sky-800 px-4 py-2 text-white disabled:opacity-50"
        >
          Ask
        </button>
      </form>

      <footer className="pt-2 text-center text-xs text-zinc-500">
        Demo using public ITU documents only. Always check the sources. No personal data is stored.
      </footer>
    </main>
  );
}
