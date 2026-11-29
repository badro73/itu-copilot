import { createTextStreamResponse } from "ai";
import { meetingRequestSchema } from "@/shared/meetings/meeting-schema";
import { analyseMeeting } from "@/server/modules/meetings/analyse-meeting";
import { handle } from "@/server/http/handle";
import { readJson, validate } from "@/server/http/validate";

export const maxDuration = 60;

export const POST = handle("meetings", async (request) => {
  const { notes } = validate(meetingRequestSchema, await readJson(request));
  return createTextStreamResponse({ stream: analyseMeeting(notes) });
});
