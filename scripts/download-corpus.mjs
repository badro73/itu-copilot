import { existsSync, readFileSync } from "node:fs";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";

const corpusDir = path.join(process.cwd(), "corpus");
const filesDir = path.join(corpusDir, "files");
const USER_AGENT = "Mozilla/5.0 (itu-copilot demo)";

const startsLikePdf = (bytes) => bytes.subarray(0, 4).toString() === "%PDF";

const alreadyDownloaded = (target) => existsSync(target) && startsLikePdf(readFileSync(target));

async function fetchPdf(url) {
  const response = await fetch(url, { headers: { "User-Agent": USER_AGENT } });
  const bytes = Buffer.from(await response.arrayBuffer());
  if (!response.ok || !startsLikePdf(bytes)) throw new Error(`HTTP ${response.status}, not a PDF`);
  return bytes;
}

async function download(source) {
  const target = path.join(filesDir, source.file);
  if (alreadyDownloaded(target)) return "already downloaded";
  const bytes = await fetchPdf(source.url);
  await writeFile(target, bytes);
  return `${Math.round(bytes.length / 1024)} KB`;
}

async function main() {
  const sources = JSON.parse(await readFile(path.join(corpusDir, "itu-public-sources.json"), "utf8"));
  await mkdir(filesDir, { recursive: true });
  const downloaded = [];
  for (const source of sources) {
    try {
      console.log(`✔ ${source.title} (${await download(source)})`);
      downloaded.push(source);
    } catch (error) {
      console.log(`✘ ${source.title}: ${error.message}`);
    }
  }
  await writeFile(path.join(corpusDir, "sources.json"), `${JSON.stringify(downloaded, null, 2)}\n`);
  console.log(`\n${downloaded.length}/${sources.length} documents ready. Next: make ingest`);
}

await main();
