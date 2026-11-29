import { describe, expect, it } from "vitest";
import { meetingToMarkdown } from "@/features/meetings/lib/meeting-markdown";
import { isNotStated, notesStatus } from "@/features/meetings/lib/notes-status";

describe("meeting markdown", () => {
  it("writes every section, even a partial result", () => {
    const markdown = meetingToMarkdown({
      title: "Weekly sync",
      summary: "Short.",
      decisions: ["Use room B"],
      actions: [{ task: "Create accounts", owner: "Lucas", due: "17 March" }],
    });
    expect(markdown).toContain("# Weekly sync");
    expect(markdown).toContain("- Use room B");
    expect(markdown).toContain("| Create accounts | Lucas | 17 March |");
    expect(markdown).toContain("## Open questions\n\n- None");
  });
});

describe("notes status", () => {
  it("needs at least 20 characters", () => {
    expect(notesStatus("too short").valid).toBe(false);
    expect(notesStatus("x".repeat(25)).valid).toBe(true);
  });

  it("refuses very long notes", () => {
    expect(notesStatus("x".repeat(30_001))).toMatchObject({ tooLong: true, valid: false });
  });

  it("recognises a missing value", () => {
    expect(isNotStated(" Not stated ")).toBe(true);
    expect(isNotStated("Lucas")).toBe(false);
  });
});
