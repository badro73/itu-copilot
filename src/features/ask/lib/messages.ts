import type { UIMessage } from "ai";

export function textOf(message: UIMessage): string {
  return message.parts.map((part) => (part.type === "text" ? part.text : "")).join("");
}

export function conversationTitle(messages: UIMessage[]): string {
  const first = messages.find((message) => message.role === "user");
  return (first && textOf(first).trim()) || "Conversation";
}

export function linkCitations(text: string, messageId: string): string {
  return text.replace(/\[(\d+)\](?!\()/g, (_, n) => `[${n}](#src-${messageId}-${n})`);
}

export function citedIds(text: string): Set<string> {
  return new Set([...text.matchAll(/\[(\d+)\]/g)].map((match) => match[1]));
}
