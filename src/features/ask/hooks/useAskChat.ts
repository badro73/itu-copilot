"use client";

import { useChat } from "@ai-sdk/react";
import { DefaultChatTransport, type UIMessage } from "ai";
import { useSavedConversation } from "@/features/history/hooks/useSavedConversation";
import { conversationTitle } from "../lib/messages";

type AskHistory = { messages: UIMessage[] };

const transport = new DefaultChatTransport({ api: "/api/ask" });

export function useAskChat() {
  const chat = useChat({
    transport,
    onFinish: ({ messages, isError }) => {
      if (!isError) history.save(conversationTitle(messages), { messages });
    },
  });
  const history = useSavedConversation<AskHistory>("ask", ({ data }) => chat.setMessages(data.messages));
  const busy = chat.status === "submitted" || chat.status === "streaming";

  function ask(question: string) {
    if (!question.trim() || busy) return;
    chat.sendMessage({ text: question.trim() });
  }

  function startOver() {
    chat.stop();
    chat.setMessages([]);
    history.reset();
  }

  return { ...chat, busy, ask, startOver };
}
