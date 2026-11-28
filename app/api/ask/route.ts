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
        messages: await convertToModelMessages(messages),
      });

      writer.merge(toUIMessageStream({ stream: result.stream, sendStart: false }));
    },
    onError: () => "Sorry, something went wrong. Please try again.",
  });

  return createUIMessageStreamResponse({ stream });
}
