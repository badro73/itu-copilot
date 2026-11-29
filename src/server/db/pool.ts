import { Pool } from "pg";
import { databaseConfig } from "../config/env";

const shared = globalThis as unknown as { ituCopilotPool?: Pool };

export function db(): Pool {
  shared.ituCopilotPool ??= new Pool({ connectionString: databaseConfig().DATABASE_URL, max: 5 });
  return shared.ituCopilotPool;
}
