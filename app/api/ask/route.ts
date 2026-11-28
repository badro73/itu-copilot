import { anthropic } from "@ai-sdk/anthropic";
import {
  convertToModelMessages,
  createUIMessageStream,
  createUIMessageStreamResponse,
  streamText,
  toUIMessageStream,
  type UIMessage,
} from "ai";
import { buildContext, ASK_ITU_INSTRUCTIONS } from "@/lib/prompt";
import { expandQuestion } from "@/lib/queries";
import { searchMany } from "@/lib/search";

export const maxDuration = 30;

/** Text of the last user message: this is what we search for. */
function lastUserText(messages: UIMessage[]): string {
  const last = [...messages].reverse().find((m) => m.role === "user");
  return (
    last?.parts
      .map((part) => (part.type === "text" ? part.text : ""))
      .join(" ")
      .trim() ?? ""
  );
}

/**
 * Keep only the text of earlier messages for the model.
 * Earlier answers can contain the model's hidden "thinking" blocks. Those blocks are
 * signed for the context they were made with, and our context (the ITU passages)
 * changes with every question, so the API would reject them.
 * Old citation numbers are removed too: they pointed to the passages of that time.
 */
function textOnly(messages: UIMessage[]): UIMessage[] {
  return messages
    .map((m) => ({
      ...m,
      parts: m.parts
        .filter((part) => part.type === "text")
        // Remove old citation numbers: [1] meant another passage in an earlier answer.
        .map((part) => (m.role === "assistant" ? { ...part, text: part.text.replace(/\s*\[\d+\]/g, "") } : part)),
    }))
    .filter((m) => m.parts.length > 0);
}

export async function POST(req: Request) {
  const { messages }: { messages: UIMessage[] } = await req.json();

  // 1. Retrieve the most relevant passages: the question itself plus a few
  //    reformulated keyword searches written by the model.
  const queries = await expandQuestion(lastUserText(messages));
  const passages = await searchMany(queries);

  const stream = createUIMessageStream({
    execute: async ({ writer }) => {
      writer.write({ type: "start" });

      // 2. Send the sources first, numbered like in the answer ([1], [2]...).
      passages.forEach((p, i) => {
        writer.write({
          type: "source-url",
          sourceId: String(i + 1),
          // "#page=N" makes the PDF open directly at the right page.
          url: p.page ? `${p.url}#page=${p.page}` : p.url,
          title: p.title,
        });
      });

      // 3. Ask the model to answer only from those passages.
      const result = streamText({
        model: anthropic(process.env.ANTHROPIC_MODEL ?? "claude-sonnet-5-5"),
        system: `${ASK_ITU_INSTRUCTIONS}\n\nContext:\n${buildContext(passages)}`,
        messages: await convertToModelMessages(textOnly(messages)),
      });

      writer.merge(toUIMessageStream({ stream: result.stream, sendStart: false }));
    },
    onError: (error) => {
      console.error("[ask] error:", error);
      return "Sorry, something went wrong. Please try again.";
    },
  });

  return createUIMessageStreamResponse({ stream });
}
