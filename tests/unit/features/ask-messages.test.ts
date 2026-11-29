import type { UIMessage } from "ai";
import { describe, expect, it } from "vitest";
import { citedIds, conversationTitle, linkCitations } from "@/features/ask/lib/messages";
import { countLinks, groupSources, pageOf } from "@/features/ask/lib/sources";

const answer: UIMessage = {
  id: "m1",
  role: "assistant",
  parts: [
    { type: "source-url", sourceId: "1", url: "https://itu.int/c.pdf#page=16", title: "Convention" },
    { type: "source-url", sourceId: "2", url: "https://itu.int/k.pdf#page=39", title: "Constitution" },
    { type: "source-url", sourceId: "3", url: "https://itu.int/c.pdf#page=9", title: "Convention" },
    { type: "text", text: "Budget [2]. Sessions [3]." },
  ],
};

describe("answer citations", () => {
  it("turns [n] into links to the source card", () => {
    expect(linkCitations("Fact [1].", "m1")).toBe("Fact [1](#src-m1-1).");
  });

  it("finds the cited numbers", () => {
    expect([...citedIds("A [2] B [3] C [2]")]).toEqual(["2", "3"]);
  });

  it("uses the first question as the title", () => {
    expect(conversationTitle([{ id: "u", role: "user", parts: [{ type: "text", text: " Hello " }] }])).toBe("Hello");
    expect(conversationTitle([])).toBe("Conversation");
  });
});

describe("sources", () => {
  it("reads the page from the link", () => {
    expect(pageOf("https://itu.int/a.pdf#page=12")).toBe(12);
    expect(pageOf("https://itu.int/a.pdf")).toBeNull();
  });

  it("groups cited passages by document", () => {
    const cited = groupSources(answer, (id) => id !== "1");
    expect(cited.map((g) => [g.title, g.links.map((l) => l.page)])).toEqual([
      ["Constitution", [39]],
      ["Convention", [9]],
    ]);
    expect(countLinks(groupSources(answer, () => true))).toBe(3);
  });
});
