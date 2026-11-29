import { createUIMessageStreamResponse, type UIMessage } from "ai";
import { z } from "zod";
import { answerQuestion } from "@/server/modules/ask/answer-question";
import { handle } from "@/server/http/handle";
import { readJson, validate } from "@/server/http/validate";

export const maxDuration = 30;

const messageSchema = z.custom<UIMessage>((value) => typeof value === "object" && value !== null);
const askSchema = z.object({ messages: z.array(messageSchema).min(1, "Ask a question first.") });

export const POST = handle("ask", async (request) => {
  const { messages } = validate(askSchema, await readJson(request));
  return createUIMessageStreamResponse({ stream: await answerQuestion(messages) });
});
