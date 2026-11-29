import { describe, expect, it } from "vitest";
import { HttpError } from "@/server/http/http-error";
import { validate } from "@/server/http/validate";
import { readReportRequest } from "@/server/modules/reports/report-request";
import { saveConversationSchema } from "@/shared/history/history-types";
import { meetingRequestSchema } from "@/shared/meetings/meeting-schema";

describe("request validation", () => {
  it("rejects notes that are too short", () => {
    expect(() => validate(meetingRequestSchema, { notes: "hi" })).toThrowError("Please paste the meeting notes first.");
  });

  it("returns a 400 HttpError", () => {
    try {
      validate(meetingRequestSchema, {});
    } catch (error) {
      expect(error).toBeInstanceOf(HttpError);
      expect((error as HttpError).status).toBe(400);
    }
  });

  it("accepts a valid conversation and shortens long titles", () => {
    const saved = validate(saveConversationSchema, {
      id: "11111111-1111-4111-8111-111111111111",
      agent: "ask",
      title: "x".repeat(200),
      data: { messages: [] },
    });
    expect(saved.title).toHaveLength(120);
  });

  it("rejects an unknown agent", () => {
    expect(() =>
      validate(saveConversationSchema, { id: "11111111-1111-4111-8111-111111111111", agent: "hack", title: "t", data: {} }),
    ).toThrow(HttpError);
  });

  it("rejects an unknown report type before reading any document", async () => {
    const form = new FormData();
    form.set("type", "poem");
    await expect(readReportRequest(form)).rejects.toThrowError("Unknown report type.");
  });
});
