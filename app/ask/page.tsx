"use client";

import { useChat } from "@ai-sdk/react";
import { DefaultChatTransport, type UIMessage } from "ai";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { Suspense, useEffect, useRef, useState } from "react";
import { AgentAvatar } from "@/components/AgentAvatar";
import { AgentHeader } from "@/components/AgentHeader";
import { AgentThinking } from "@/components/AgentThinking";
import { ChatMessage } from "@/components/ChatMessage";
import { Sidebar } from "@/components/Sidebar";
import { agentById, EXAMPLES } from "@/lib/agents-ui";
import { loadHistory, newConversationId, saveHistory } from "@/lib/history-client";

type AskHistory = { messages: UIMessage[] };

/** Title of a conversation in the history: its first question. */
function firstQuestion(messages: UIMessage[]): string {
  const first = messages.find((m) => m.role === "user");
  const text = first?.parts.map((p) => (p.type === "text" ? p.text : "")).join(" ").trim();
  return text || "Conversation";
}

export default function AskItuPage() {
  // useSearchParams (the ?c= of a saved conversation) needs a Suspense boundary.
  return (
    <Suspense>
      <AskItu />
    </Suspense>
  );
}

function AskItu() {
  const [input, setInput] = useState("");
  const bottomRef = useRef<HTMLDivElement>(null);
  const { messages, sendMessage, setMessages, status, stop, error } = useChat({
    transport: new DefaultChatTransport({ api: "/api/ask" }),
  });
  const busy = status === "submitted" || status === "streaming";
  const ada = agentById("ask");

  // History: the id of the open conversation, and the ?c= in the URL.
  const router = useRouter();
  const pathname = usePathname();
  const openId = useSearchParams().get("c");
  const conversationId = useRef("");
  const wasBusy = useRef(false);

  // Open a saved conversation when the URL has ?c=<id>.
  useEffect(() => {
    if (!openId || openId === conversationId.current) return;
    conversationId.current = openId;
    loadHistory<AskHistory>(openId).then((saved) => {
      if (saved) setMessages(saved.data.messages);
    });
  }, [openId, setMessages]);

  // Save the conversation each time an answer is finished.
  useEffect(() => {
    if (busy) {
      wasBusy.current = true;
      return;
    }
    if (!wasBusy.current || status !== "ready" || messages.length === 0) return;
    wasBusy.current = false;
    conversationId.current ||= newConversationId();
    const id = conversationId.current;
    saveHistory(id, "ask", firstQuestion(messages), { messages } satisfies AskHistory);
    if (openId !== id) router.replace(`${pathname}?c=${id}`);
  }, [busy, status, messages, openId, pathname, router]);

  function newConversation() {
    stop();
    setMessages([]);
    conversationId.current = "";
    router.replace(pathname);
  }

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, status]);

  function ask(question: string) {
    if (!question.trim() || busy) return;
    sendMessage({ text: question.trim() });
    setInput("");
  }

  return (
    <div className="flex h-screen">
      <Sidebar onNew={newConversation} />

      <div className="flex min-w-0 flex-1 flex-col">
        <AgentHeader agentId="ask" subtitle="Grounded answers from public ITU documents, with sources" />

        <main className="flex-1 overflow-y-auto">
          <div className="mx-auto w-full max-w-3xl space-y-6 px-4 py-8">
            {messages.length === 0 && (
              <div className="pt-4 text-center">
                <div className="enter relative mx-auto w-fit">
                  <AgentAvatar {...ada.look} mood="wave" size={170} label={`${ada.persona}, ${ada.name}`} />
                  <div className="bubble absolute -right-48 top-4 hidden w-52 rounded-2xl rounded-bl-sm border border-slate-200 bg-white px-4 py-3 text-left text-sm text-brand-900 shadow-lg sm:block">
                    Hi, I&apos;m {ada.persona}! I answer only from ITU documents.
                  </div>
                </div>
                <h2 className="mt-4 font-display text-3xl font-bold text-brand-900">How can I help you today?</h2>
                <p className="mx-auto mt-2 max-w-md text-slate-500">
                  Ask about ITU strategy, study groups, governance or AI. Every answer cites the documents it comes
                  from.
                </p>
                <div className="mt-8 grid gap-3 text-left sm:grid-cols-2">
                  {EXAMPLES.map((example) => (
                    <button
                      key={example.question}
                      onClick={() => ask(example.question)}
                      className="lift rounded-2xl border border-slate-200 bg-white p-4 text-sm"
                    >
                      <span className="text-xs font-semibold uppercase tracking-wide text-brand-600">
                        {example.label}
                      </span>
                      <p className="mt-1 text-slate-700">{example.question}</p>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {messages.map((message) => (
              <ChatMessage key={message.id} message={message} />
            ))}

            {status === "submitted" && (
              <AgentThinking
                agentId="ask"
                title={`${ada.persona} is reading the ITU documents…`}
                steps={["Writing a few keyword searches", "Ranking passages by rare words", "Answering only from the best passages"]}
              />
            )}

            {error && (
              <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
                Something went wrong. Check that the database is running and the API key is set, then try again.
              </div>
            )}
            <div ref={bottomRef} />
          </div>
        </main>

        <div className="border-t border-slate-200 bg-white px-4 py-4">
          <form
            className="mx-auto flex w-full max-w-3xl items-end gap-2 rounded-2xl border border-slate-300 bg-white p-2 shadow-sm focus-within:border-brand-600"
            onSubmit={(e) => {
              e.preventDefault();
              ask(input);
            }}
          >
            <textarea
              rows={1}
              value={input}
              placeholder={`Ask ${ada.persona} about ITU strategy, study groups, governance…`}
              onChange={(e) => setInput(e.currentTarget.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.shiftKey) {
                  e.preventDefault();
                  ask(input);
                }
              }}
              className="max-h-40 flex-1 resize-none bg-transparent px-2 py-2 outline-none"
            />
            {busy ? (
              <button
                type="button"
                onClick={() => stop()}
                className="rounded-xl bg-slate-200 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-300"
              >
                Stop
              </button>
            ) : (
              <button
                type="submit"
                disabled={!input.trim()}
                className="min-h-11 rounded-xl bg-brand-900 px-5 text-sm font-semibold text-white hover:bg-navy-800 disabled:opacity-40"
              >
                Ask
              </button>
            )}
          </form>
          <p className="mx-auto mt-2 max-w-3xl text-center text-xs text-slate-400">
            Enter to send · Shift + Enter for a new line · Answers can be wrong: check the sources.
          </p>
        </div>
      </div>
    </div>
  );
}
