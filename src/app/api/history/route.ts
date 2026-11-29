import { MAX_HISTORY_BYTES, saveConversationSchema } from "@/shared/history/history-types";
import { saveConversation } from "@/server/modules/history/commands/save-conversation";
import { listConversations } from "@/server/modules/history/queries/list-conversations";
import { handle } from "@/server/http/handle";
import { tooLarge } from "@/server/http/http-error";
import { noContent } from "@/server/http/responses";
import { validate } from "@/server/http/validate";

export const GET = handle("history", async () => Response.json(await listConversations()));

export const POST = handle("history", async (request) => {
  const body = await request.text();
  if (body.length > MAX_HISTORY_BYTES) throw tooLarge("Too big to save.");
  await saveConversation(validate(saveConversationSchema, JSON.parse(body)));
  return noContent();
});
