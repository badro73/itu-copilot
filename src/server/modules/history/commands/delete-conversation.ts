import { db } from "../../../db/pool";

export async function deleteConversation(id: string): Promise<void> {
  await db().query("DELETE FROM conversations WHERE id = $1", [id]);
}
