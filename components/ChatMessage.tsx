"use client";

import type { UIMessage } from "ai";
import { useState } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { agentById } from "@/lib/agents-ui";
import { AgentAvatar } from "./AgentAvatar";
import { SourceList } from "./SourceList";

function textOf(message: UIMessage): string {
  return message.parts.map((part) => (part.type === "text" ? part.text : "")).join("");
}

/** Turn "[1]" citations into links to the matching source card. */
function linkCitations(text: string, messageId: string): string {
  return text.replace(/\[(\d+)\](?!\()/g, (_, n) => `[${n}](#src-${messageId}-${n})`);
}

/** Citation numbers used in the answer, e.g. "[1] ... [3]" gives {"1", "3"}. */
function citedIdsOf(text: string): Set<string> {
  return new Set([...text.matchAll(/\[(\d+)\]/g)].map((match) => match[1]));
}

export function ChatMessage({ message }: { message: UIMessage }) {
  const [copied, setCopied] = useState(false);
  const text = textOf(message);
  const ada = agentById("ask");

  if (message.role === "user") {
    return (
      <div className="msg-in flex justify-end">
        <div className="max-w-[85%] rounded-2xl rounded-br-md bg-brand-900 px-4 py-2.5 leading-relaxed text-white">
          {text}
        </div>
      </div>
    );
  }

  return (
    <div className="msg-in flex gap-3">
      <span className="flex h-12 w-11 shrink-0 justify-center overflow-hidden rounded-2xl" style={{ background: ada.tint }}>
        <AgentAvatar {...ada.look} size={44} animate={false} />
      </span>
      <div className="min-w-0 flex-1 rounded-2xl rounded-tl-md border border-slate-200 bg-white px-5 py-4 shadow-[0_12px_28px_-22px_rgba(11,42,68,0.4)]">
        <div className="answer text-[15px] leading-relaxed text-slate-700">
          <ReactMarkdown
            remarkPlugins={[remarkGfm]}
            components={{
              a: ({ href, children }) =>
                href?.startsWith("#src-") ? (
                  <a
                    href={href}
                    className="mx-0.5 inline-flex h-5 min-w-5 items-center justify-center rounded bg-brand-100 px-1 align-text-top text-[11px] font-semibold text-brand-700 no-underline hover:bg-brand-600 hover:text-white"
                  >
                    {children}
                  </a>
                ) : (
                  <a href={href} target="_blank" rel="noopener noreferrer" className="text-brand-600 underline">
                    {children}
                  </a>
                ),
            }}
          >
            {linkCitations(text, message.id)}
          </ReactMarkdown>
        </div>

        <SourceList message={message} citedIds={citedIdsOf(text)} />

        {text && (
          <div className="mt-3 flex justify-end">
            <button
              onClick={async () => {
                await navigator.clipboard.writeText(text);
                setCopied(true);
                setTimeout(() => setCopied(false), 1500);
              }}
              className="text-xs text-slate-400 hover:text-slate-700"
            >
              {copied ? "Copied" : "Copy answer"}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
