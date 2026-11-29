import type { UIMessage } from "ai";
import { describe, expect, it } from "vitest";
import { historyForModel, lastUserText, stripCitations } from "@/server/modules/ask/conversation";

const messages: UIMessage[] = [
  { id: "1", role: "user", parts: [{ type: "text", text: "First question" }] },
  {
    id: "2",
    role: "assistant",
    parts: [
      { type: "reasoning", text: "hidden", providerMetadata: { anthropic: { signature: "x" } } },
      { type: "source-url", sourceId: "1", url: "https://itu.int/a.pdf#page=2", title: "A" },
      { type: "text", text: "The Council meets annually [1], in Geneva [2]." },
    ],
  },
  { id: "3", role: "user", parts: [{ type: "text", text: " How often? " }] },
];

describe("ask conversation", () => {
  it("reads the last question", () => {
    expect(lastUserText(messages)).toBe("How often?");
  });

  it("removes citation numbers", () => {
    expect(stripCitations("Annually [1], in Geneva [12].")).toBe("Annually, in Geneva.");
  });

  it("sends only text to the model, without old citations or hidden thinking", () => {
    const history = historyForModel(messages);
    expect(history[1].parts).toEqual([{ type: "text", text: "The Council meets annually, in Geneva." }]);
    expect(history.flatMap((m) => m.parts).every((part) => part.type === "text")).toBe(true);
  });
});
