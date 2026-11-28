/**
 * Download the public ITU documents listed in corpus/itu-public-sources.json
 * into corpus/files/, then write corpus/sources.json with the ones that worked.
 *
 * Usage: make corpus-download
 */
import { readFile, writeFile, mkdir } from "node:fs/promises";
import { existsSync, readFileSync } from "node:fs";
import path from "node:path";

const dir = path.join(process.cwd(), "corpus");
const sources = JSON.parse(await readFile(path.join(dir, "itu-public-sources.json"), "utf8"));
await mkdir(path.join(dir, "files"), { recursive: true });

const ok = [];
for (const source of sources) {
  const target = path.join(dir, "files", source.file);
  if (existsSync(target) && readFileSync(target).subarray(0, 4).toString() === "%PDF") {
    ok.push(source);
    console.log(`✔ ${source.title} (already downloaded)`);
    continue;
  }
  try {
    const res = await fetch(source.url, { headers: { "User-Agent": "Mozilla/5.0 (itu-copilot demo)" } });
    const bytes = Buffer.from(await res.arrayBuffer());
    if (!res.ok || bytes.subarray(0, 4).toString() !== "%PDF") {
      throw new Error(`HTTP ${res.status}, not a PDF`);
    }
    await writeFile(target, bytes);
    ok.push(source);
    console.log(`✔ ${source.title} (${Math.round(bytes.length / 1024)} KB)`);
  } catch (error) {
    console.log(`✘ ${source.title}: ${error.message}`);
  }
}

await writeFile(path.join(dir, "sources.json"), JSON.stringify(ok, null, 2) + "\n");
console.log(`\n${ok.length}/${sources.length} documents downloaded. corpus/sources.json is ready: run make ingest`);
