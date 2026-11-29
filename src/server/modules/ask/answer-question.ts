import "server-only";
import { convertToModelMessages, createUIMessageStream, streamText, toUIMessageStream, type UIMessage } from "ai";
import { chatModel } from "../../ai/model";
import { findPassages } from "../knowledge/queries/search-passages";
import type { Passage } from "../knowledge/types";
import { historyForModel, lastUserText } from "./conversation";
import { expandQuestion } from "./expand-question";
import { askInstructions } from "./instructions";
import { sourceParts } from "./source-parts";

async function streamAnswer(messages: UIMessage[], passages: Passage[]) {
  return streamText({
    model: chatModel(),
    system: askInstructions(passages),
    messages: await convertToModelMessages(historyForModel(messages)),
  });
}

function hideError(error: unknown): string {
  console.error("[ask]", error);
  return "Sorry, something went wrong. Please try again.";
}

export async function answerQuestion(messages: UIMessage[]) {
  const passages = await findPassages(await expandQuestion(lastUserText(messages)));

  return createUIMessageStream({
    execute: async ({ writer }) => {
      writer.write({ type: "start" });
      sourceParts(passages).forEach((part) => writer.write(part));
      const result = await streamAnswer(messages, passages);
      writer.merge(toUIMessageStream({ stream: result.stream, sendStart: false }));
    },
    onError: hideError,
  });
}
