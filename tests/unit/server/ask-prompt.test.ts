import { describe, expect, it } from "vitest";
import { buildContext } from "@/server/modules/ask/instructions";
import { parseQueries } from "@/server/modules/ask/parse-queries";
import { pageUrl, sourceParts } from "@/server/modules/ask/source-parts";
import type { Passage } from "@/server/modules/knowledge/types";

const passages: Passage[] = [
  { id: 7, title: "Convention", url: "https://itu.int/c.pdf", page: 16, content: "The Council shall…", score: 3 },
  { id: 9, title: "Notes", url: "https://itu.int/n.txt", page: null, content: "Plain text", score: 1 },
];

describe("ask prompt", () => {
  it("numbers the passages for citations", () => {
    expect(buildContext(passages)).toBe("[1] (Convention, page 16)\nThe Council shall…\n\n[2] (Notes)\nPlain text");
    expect(buildContext([])).toBe("No relevant passage was found.");
  });

  it("turns passages into numbered source links that open the right page", () => {
    expect(sourceParts(passages).map((part) => [part.sourceId, part.url])).toEqual([
      ["1", "https://itu.int/c.pdf#page=16"],
      ["2", "https://itu.int/n.txt"],
    ]);
    expect(pageUrl("u", null)).toBe("u");
  });

  it("cleans the queries written by the model", () => {
    expect(parseQueries('1. Council functions\n- "Article 10 Council"\n\n3. Council shall consider\nextra query')).toEqual([
      "Council functions",
      "Article 10 Council",
      "Council shall consider",
    ]);
  });
});
