import { Pool } from "pg";

// One shared connection pool, reused across requests (and across hot reloads in dev).
const globalForPool = globalThis as unknown as { pgPool?: Pool };

export const pool =
  globalForPool.pgPool ??
  new Pool({ connectionString: process.env.DATABASE_URL, max: 5 });

if (process.env.NODE_ENV !== "production") globalForPool.pgPool = pool;
