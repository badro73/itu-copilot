import type { HistoryItem } from "@/shared/history/history-types";
import { db } from "../../../db/pool";

export async function listConversations(limit = 50): Promise<HistoryItem[]> {
  const { rows } = await db().query<HistoryItem>(
    `SELECT id, agent, title, updated_at AS "updatedAt"
       FROM conversations ORDER BY updated_at DESC LIMIT $1`,
    [limit],
  );
  return rows;
}
