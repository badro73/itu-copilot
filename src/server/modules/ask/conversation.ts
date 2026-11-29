import type { UIMessage } from "ai";

type TextPart = { type: "text"; text: string };

const isTextPart = (part: UIMessage["parts"][number]): part is TextPart => part.type === "text";

export function lastUserText(messages: UIMessage[]): string {
  const last = messages.findLast((message) => message.role === "user");
  return (last?.parts ?? [])
    .filter(isTextPart)
    .map((part) => part.text)
    .join(" ")
    .trim();
}

export function stripCitations(text: string): string {
  return text.replace(/\s*\[\d+\]/g, "");
}

function textPartsOf(message: UIMessage): TextPart[] {
  const parts = message.parts.filter(isTextPart);
  if (message.role !== "assistant") return parts;
  return parts.map((part) => ({ ...part, text: stripCitations(part.text) }));
}

export function historyForModel(messages: UIMessage[]): UIMessage[] {
  return messages
    .map((message) => ({ ...message, parts: textPartsOf(message) }))
    .filter((message) => message.parts.length > 0);
}
