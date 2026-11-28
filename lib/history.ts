import { pool } from "./db";

export const AGENT_IDS = ["ask", "meetings", "reports"] as const;
export type AgentId = (typeof AGENT_IDS)[number];

export type HistoryItem = { id: string; agent: AgentId; title: string; updatedAt: string };
export type Conversation<T = unknown> = HistoryItem & { data: T };

/** Largest item we store (the Report Drafter keeps the report, not the document). */
export const MAX_HISTORY_BYTES = 2_000_000;

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
export const isUuid = (value: string) => UUID.test(value);
export const isAgentId = (value: string): value is AgentId => (AGENT_IDS as readonly string[]).includes(value);

/** Latest conversations, newest first. */
export async function listConversations(limit = 50): Promise<HistoryItem[]> {
  const { rows } = await pool.query<HistoryItem>(
    `SELECT id, agent, title, updated_at AS "updatedAt"
       FROM conversations ORDER BY updated_at DESC LIMIT $1`,
    [limit],
  );
  return rows;
}

export async function getConversation(id: string): Promise<Conversation | null> {
  const { rows } = await pool.query<Conversation>(
    `SELECT id, agent, title, data, updated_at AS "updatedAt" FROM conversations WHERE id = $1`,
    [id],
  );
  return rows[0] ?? null;
}

/** Create the conversation, or update it if it already exists (same id). */
export async function saveConversation(id: string, agent: AgentId, title: string, data: unknown): Promise<void> {
  await pool.query(
    `INSERT INTO conversations (id, agent, title, data) VALUES ($1, $2, $3, $4)
     ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, data = EXCLUDED.data, updated_at = now()`,
    [id, agent, title.slice(0, 120), JSON.stringify(data)],
  );
}

export async function deleteConversation(id: string): Promise<void> {
  await pool.query("DELETE FROM conversations WHERE id = $1", [id]);
}
