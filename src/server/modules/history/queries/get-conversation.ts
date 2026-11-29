import type { Conversation } from "@/shared/history/history-types";
import { db } from "../../../db/pool";

export async function getConversation(id: string): Promise<Conversation | null> {
  const { rows } = await db().query<Conversation>(
    `SELECT id, agent, title, data, updated_at AS "updatedAt" FROM conversations WHERE id = $1`,
    [id],
  );
  return rows[0] ?? null;
}
