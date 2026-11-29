import type { Passage } from "../types";

export function mergeBestPassages(results: Passage[][], limit: number): Passage[] {
  const best = new Map<number, Passage>();
  for (const passage of results.flat()) {
    const known = best.get(passage.id);
    if (!known || passage.score > known.score) best.set(passage.id, passage);
  }
  return [...best.values()].sort((a, b) => b.score - a.score).slice(0, limit);
}
