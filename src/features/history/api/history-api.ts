import type { AgentId } from "@/shared/agents/agent-ids";
import type { Conversation, HistoryItem } from "@/shared/history/history-types";

export const HISTORY_CHANGED = "history:changed";

const notifyChange = () => window.dispatchEvent(new Event(HISTORY_CHANGED));

export function newConversationId(): string {
  return crypto.randomUUID();
}

export async function listHistory(): Promise<HistoryItem[]> {
  const response = await fetch("/api/history");
  return response.ok ? response.json() : [];
}

export async function loadConversation<Data>(id: string): Promise<Conversation<Data> | null> {
  const response = await fetch(`/api/history/${id}`);
  return response.ok ? response.json() : null;
}

export async function saveConversation(id: string, agent: AgentId, title: string, data: unknown): Promise<void> {
  try {
    const response = await fetch("/api/history", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ id, agent, title, data }),
    });
    if (response.ok) notifyChange();
  } catch (error) {
    console.warn("Could not save the history", error);
  }
}

export async function deleteConversation(id: string): Promise<void> {
  await fetch(`/api/history/${id}`, { method: "DELETE" });
  notifyChange();
}
