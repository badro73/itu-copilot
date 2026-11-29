import path from "node:path";
import { ingestCorpus } from "../src/server/modules/knowledge/ingestion/ingest-corpus";
import { closeKnowledgeStore } from "../src/server/modules/knowledge/ingestion/knowledge-store";

async function main() {
  const corpusDir = path.join(process.cwd(), "corpus");
  const count = await ingestCorpus(corpusDir, ({ title, pages, passages }) =>
    console.log(`✔ ${title}: ${pages} pages, ${passages} passages`),
  );
  console.log(`Done: ${count} documents loaded.`);
}

main()
  .catch((error) => {
    console.error(error);
    process.exitCode = 1;
  })
  .finally(closeKnowledgeStore);
