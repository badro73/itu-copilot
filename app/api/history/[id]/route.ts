import { deleteConversation, getConversation, isUuid } from "@/lib/history";

type Context = { params: Promise<{ id: string }> };

/** Open one saved conversation. */
export async function GET(_req: Request, { params }: Context) {
  const { id } = await params;
  if (!isUuid(id)) return new Response("Not found.", { status: 404 });
  const conversation = await getConversation(id);
  return conversation ? Response.json(conversation) : new Response("Not found.", { status: 404 });
}

/** Delete one saved conversation. */
export async function DELETE(_req: Request, { params }: Context) {
  const { id } = await params;
  if (!isUuid(id)) return new Response("Not found.", { status: 404 });
  await deleteConversation(id);
  return new Response(null, { status: 204 });
}
