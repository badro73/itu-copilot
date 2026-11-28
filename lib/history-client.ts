"use client";

import type { AgentId, Conversation } from "./history";

/** Sent when the history changes, so the sidebar list refreshes. */
export const HISTORY_EVENT = "history:changed";

export function newConversationId(): string {
  return crypto.randomUUID();
}

/** Save (or update) a conversation. Errors are only logged: history must never block the agent. */
export async function saveHistory(id: string, agent: AgentId, title: string, data: unknown): Promise<void> {
  try {
    const res = await fetch("/api/history", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ id, agent, title, data }),
    });
    if (res.ok) window.dispatchEvent(new Event(HISTORY_EVENT));
  } catch (error) {
    console.warn("Could not save the history", error);
  }
}

export async function loadHistory<T>(id: string): Promise<Conversation<T> | null> {
  const res = await fetch(`/api/history/${id}`);
  return res.ok ? ((await res.json()) as Conversation<T>) : null;
}

export async function deleteHistory(id: string): Promise<void> {
  await fetch(`/api/history/${id}`, { method: "DELETE" });
  window.dispatchEvent(new Event(HISTORY_EVENT));
}
