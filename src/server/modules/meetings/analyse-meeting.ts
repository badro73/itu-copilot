import "server-only";
import { Output, streamText, toTextStream } from "ai";
import { meetingSchema } from "@/shared/meetings/meeting-schema";
import { chatModel } from "../../ai/model";
import { MEETING_INSTRUCTIONS, notesPrompt } from "./instructions";

export function analyseMeeting(notes: string): ReadableStream<string> {
  const result = streamText({
    model: chatModel(),
    system: MEETING_INSTRUCTIONS,
    prompt: notesPrompt(notes),
    output: Output.object({ schema: meetingSchema }),
    onError: ({ error }) => console.error("[meetings]", error),
  });
  return toTextStream({ stream: result.stream });
}
