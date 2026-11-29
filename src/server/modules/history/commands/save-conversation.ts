import type { SaveConversation } from "@/shared/history/history-types";
import { db } from "../../../db/pool";

export async function saveConversation({ id, agent, title, data }: SaveConversation): Promise<void> {
  await db().query(
    `INSERT INTO conversations (id, agent, title, data) VALUES ($1, $2, $3, $4)
     ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, data = EXCLUDED.data, updated_at = now()`,
    [id, agent, title, JSON.stringify(data)],
  );
}
