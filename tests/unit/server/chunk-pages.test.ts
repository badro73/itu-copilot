import { describe, expect, it } from "vitest";
import { chunkPages } from "@/server/modules/knowledge/ingestion/chunk-pages";

const words = (count: number, prefix = "w") => Array.from({ length: count }, (_, i) => `${prefix}${i}`).join(" ");

describe("chunkPages", () => {
  it("returns nothing for empty pages", () => {
    expect(chunkPages([{ page: 1, text: "   " }])).toEqual([]);
  });

  it("cuts long text into overlapping passages", () => {
    const chunks = chunkPages([{ page: 1, text: words(1000) }], 500, 80);
    expect(chunks).toHaveLength(3);
    expect(chunks[1].content.startsWith("w420 ")).toBe(true);
  });

  it("merges short pages and keeps the first page of each passage", () => {
    const chunks = chunkPages([
      { page: 3, text: words(10, "a") },
      { page: 4, text: words(10, "b") },
    ]);
    expect(chunks).toEqual([{ page: 3, content: `${words(10, "a")} ${words(10, "b")}` }]);
  });
});
