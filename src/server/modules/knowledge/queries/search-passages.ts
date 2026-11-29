import { db } from "../../../db/pool";
import type { Passage } from "../types";
import { mergeBestPassages } from "./merge-passages";
import { PASSAGE_SEARCH_SQL } from "./passage-search.sql";

export const PASSAGES_PER_ANSWER = 8;

export async function searchPassages(query: string, limit = PASSAGES_PER_ANSWER): Promise<Passage[]> {
  const { rows } = await db().query<Passage>(PASSAGE_SEARCH_SQL, [query, limit]);
  return rows;
}

export async function findPassages(queries: string[], limit = PASSAGES_PER_ANSWER): Promise<Passage[]> {
  const results = await Promise.all(queries.map((query) => searchPassages(query, limit)));
  return mergeBestPassages(results, limit);
}
