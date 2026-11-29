import { describe, expect, it } from "vitest";
import { mergeBestPassages } from "@/server/modules/knowledge/queries/merge-passages";
import type { Passage } from "@/server/modules/knowledge/types";

const passage = (id: number, score: number): Passage => ({ id, score, title: "T", url: "u", page: 1, content: "c" });

describe("mergeBestPassages", () => {
  it("removes duplicates, keeps the best score and sorts", () => {
    const merged = mergeBestPassages([[passage(1, 1), passage(2, 5)], [passage(1, 9), passage(3, 2)]], 10);
    expect(merged.map((p) => [p.id, p.score])).toEqual([
      [1, 9],
      [2, 5],
      [3, 2],
    ]);
  });

  it("keeps only the limit", () => {
    expect(mergeBestPassages([[passage(1, 1), passage(2, 2), passage(3, 3)]], 2)).toHaveLength(2);
  });
});
