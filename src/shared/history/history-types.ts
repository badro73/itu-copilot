import { z } from "zod";
import { AGENT_IDS, type AgentId } from "../agents/agent-ids";

export type HistoryItem = { id: string; agent: AgentId; title: string; updatedAt: string };
export type Conversation<Data = unknown> = HistoryItem & { data: Data };

export const MAX_HISTORY_BYTES = 2_000_000;
export const MAX_TITLE_CHARS = 120;

export const conversationIdSchema = z.uuid();

export const saveConversationSchema = z.object({
  id: conversationIdSchema,
  agent: z.enum(AGENT_IDS),
  title: z.string().trim().min(1).transform((title) => title.slice(0, MAX_TITLE_CHARS)),
  data: z.unknown().refine((data) => data !== undefined, "data is required"),
});

export type SaveConversation = z.infer<typeof saveConversationSchema>;
