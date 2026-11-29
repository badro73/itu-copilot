import { readFile } from "node:fs/promises";
import path from "node:path";
import type { SourceDocument } from "../types";
import { chunkPages } from "./chunk-pages";
import { filePages } from "./extract-pages";
import { clearKnowledge, saveChunks, savePages } from "./knowledge-store";

export type IngestReport = { title: string; pages: number; passages: number };

async function readSources(corpusDir: string): Promise<SourceDocument[]> {
  return JSON.parse(await readFile(path.join(corpusDir, "sources.json"), "utf8"));
}

async function ingestDocument(corpusDir: string, source: SourceDocument): Promise<IngestReport> {
  const pages = await filePages(path.join(corpusDir, "files", source.file));
  const chunks = chunkPages(pages);
  await savePages(source, pages);
  await saveChunks(source, chunks);
  return { title: source.title, pages: pages.length, passages: chunks.length };
}

export async function ingestCorpus(corpusDir: string, onDocument: (report: IngestReport) => void): Promise<number> {
  const sources = await readSources(corpusDir);
  await clearKnowledge();
  for (const source of sources) onDocument(await ingestDocument(corpusDir, source));
  return sources.length;
}
