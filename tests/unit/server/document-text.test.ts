import { describe, expect, it } from "vitest";
import { documentText } from "@/server/modules/reports/document-text";
import { documentPrompt, reportInstructions } from "@/server/modules/reports/instructions";

describe("documentText", () => {
  it("adds page markers and skips empty pages", () => {
    const result = documentText([
      { page: 1, text: "First   page" },
      { page: 2, text: "  " },
      { page: 3, text: "Third\n\n\n\npage" },
    ]);
    expect(result).toEqual({ text: "[page 1]\nFirst page\n\n[page 3]\nThird\n\npage", firstPage: 1, lastPage: 3, truncated: false });
  });

  it("stops at the limit and says so", () => {
    const result = documentText([
      { page: 1, text: "a".repeat(50) },
      { page: 2, text: "b".repeat(50) },
    ], 80);
    expect(result.truncated).toBe(true);
    expect(result.lastPage).toBe(1);
  });

  it("has no page numbers for a text file", () => {
    expect(documentText([{ page: null, text: "Plain" }])).toMatchObject({ text: "Plain", firstPage: null });
  });
});

describe("report instructions", () => {
  it("uses the language, the audience and the report type", () => {
    const rules = reportInstructions({ type: "key-points", language: "French", audience: "new staff" });
    expect(rules).toContain("Write in French");
    expect(rules).toContain("for this audience: new staff");
    expect(rules).toContain("8 to 12 most important points");
  });

  it("protects the document title in the prompt", () => {
    expect(documentPrompt('My "doc"', "text")).toBe("<document title=\"My 'doc'\">\ntext\n</document>");
  });
});
