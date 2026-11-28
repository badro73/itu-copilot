import { isAgentId, isUuid, listConversations, MAX_HISTORY_BYTES, saveConversation } from "@/lib/history";

/** List of saved conversations (for the sidebar). */
export async function GET() {
  try {
    return Response.json(await listConversations());
  } catch (error) {
    console.error("[history] error:", error);
    return Response.json([], { status: 500 });
  }
}

/** Save a conversation: { id, agent, title, data }. */
export async function POST(req: Request) {
  const body = await req.text();
  if (body.length > MAX_HISTORY_BYTES) return new Response("Too big to save.", { status: 413 });

  const { id, agent, title, data } = JSON.parse(body) as { id?: string; agent?: string; title?: string; data?: unknown };
  if (!id || !isUuid(id) || !agent || !isAgentId(agent) || !title?.trim() || data === undefined) {
    return new Response("Invalid conversation.", { status: 400 });
  }
  try {
    await saveConversation(id, agent, title.trim(), data);
    return new Response(null, { status: 204 });
  } catch (error) {
    console.error("[history] error:", error);
    return new Response("Could not save.", { status: 500 });
  }
}
