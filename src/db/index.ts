import { drizzle } from "drizzle-orm/node-postgres";
import { Pool } from "pg";

// Do not throw at import time when DATABASE_URL is missing: Next.js imports
// API route modules while collecting page data during `next build`, so a
// top-level throw breaks the whole build (and deployment) even though the
// storefront itself runs from the static catalog. Without a database the
// pool simply never connects; database-backed API routes will fail at
// request time until DATABASE_URL is configured, while the site builds
// and serves normally.
const databaseUrl = process.env.DATABASE_URL;

export const isDatabaseConfigured = Boolean(databaseUrl);

const globalForDb = globalThis as typeof globalThis & {
  __arenaNextJsPostgresqlPool?: Pool;
};

export const pool =
  globalForDb.__arenaNextJsPostgresqlPool ??
  new Pool({
    connectionString:
      databaseUrl ?? "postgresql://postgres:postgres@127.0.0.1:5432/app_db",
    // Never keep a serverless invocation waiting on an unreachable database.
    connectionTimeoutMillis: 5000,
  });

if (process.env.NODE_ENV !== "production") {
  globalForDb.__arenaNextJsPostgresqlPool = pool;
}

export const db = drizzle(pool);
