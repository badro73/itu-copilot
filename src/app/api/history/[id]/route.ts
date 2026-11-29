import { conversationIdSchema } from "@/shared/history/history-types";
import { deleteConversation } from "@/server/modules/history/commands/delete-conversation";
import { getConversation } from "@/server/modules/history/queries/get-conversation";
import { handle } from "@/server/http/handle";
import { notFound } from "@/server/http/http-error";
import { noContent } from "@/server/http/responses";

type Context = { params: Promise<{ id: string }> };

async function conversationId({ params }: Context): Promise<string> {
  const parsed = conversationIdSchema.safeParse((await params).id);
  if (!parsed.success) throw notFound();
  return parsed.data;
}

export const GET = handle<Context>("history", async (_request, context) => {
  const conversation = await getConversation(await conversationId(context));
  if (!conversation) throw notFound();
  return Response.json(conversation);
});

export const DELETE = handle<Context>("history", async (_request, context) => {
  await deleteConversation(await conversationId(context));
  return noContent();
});
