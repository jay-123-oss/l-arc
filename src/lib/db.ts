import { neon, type NeonQueryFunction } from "@neondatabase/serverless";

let _sql: NeonQueryFunction<false, false> | null = null;

/**
 * Returns the Neon serverless SQL client if DATABASE_URL is configured.
 * Falls back to null in environments without DATABASE_URL so static builds
 * and local demos without env vars continue to work gracefully.
 */
export function getDb(): NeonQueryFunction<false, false> | null {
  const url = process.env.DATABASE_URL;
  if (!url) return null;
  if (!_sql) {
    _sql = neon(url);
  }
  return _sql;
}
