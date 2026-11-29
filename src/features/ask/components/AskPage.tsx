"use client";

import { agentById } from "@/shared/agents/agents";
import { AgentThinking } from "@/shared/ui/AgentThinking";
import { ErrorNotice } from "@/shared/ui/ErrorNotice";
import { AgentWorkspace } from "@/features/workspace/AgentWorkspace";
import { useAskChat } from "../hooks/useAskChat";
import { useScrollToEnd } from "../hooks/useScrollToEnd";
import { THINKING_STEPS } from "../lib/examples";
import { AskComposer } from "./AskComposer";
import { AskWelcome } from "./AskWelcome";
import { ChatMessage } from "./ChatMessage";

export function AskPage() {
  const { messages, status, error, busy, ask, stop, startOver } = useAskChat();
  const endRef = useScrollToEnd<HTMLDivElement>(messages, status);
  const ada = agentById("ask");

  return (
    <AgentWorkspace
      agentId="ask"
      subtitle="Grounded answers from public ITU documents, with sources"
      newLabel="+ New conversation"
      onNew={startOver}
      footer={<AskComposer busy={busy} onAsk={ask} onStop={stop} />}
    >
      <div className="mx-auto w-full max-w-3xl space-y-6 px-4 py-8">
        {messages.length === 0 && <AskWelcome onAsk={ask} />}
        {messages.map((message) => (
          <ChatMessage key={message.id} message={message} />
        ))}
        {status === "submitted" && (
          <AgentThinking agentId="ask" title={`${ada.persona} is reading the ITU documents…`} steps={THINKING_STEPS} />
        )}
        {error && <ErrorNotice>Something went wrong. Check that the database is running and the API key is set, then try again.</ErrorNotice>}
        <div ref={endRef} />
      </div>
    </AgentWorkspace>
  );
}
