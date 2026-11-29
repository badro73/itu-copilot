import { readFile } from "node:fs/promises";
import path from "node:path";
import { db } from "../src/server/db/pool";

async function main() {
  const schema = await readFile(path.join(process.cwd(), "db", "schema.sql"), "utf8");
  await db().query(schema);
  console.log("Tables ready: chunks, pages, conversations.");
}

main()
  .catch((error) => {
    console.error(error);
    process.exitCode = 1;
  })
  .finally(() => db().end());
