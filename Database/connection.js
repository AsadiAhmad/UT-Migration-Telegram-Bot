// Database/connection.js
// On Cloudflare Workers, D1 is accessed through the env binding directly.
// This module just validates and returns that binding.

export function getDb(env) {
  if (!env?.DB) {
    throw new Error("D1 binding 'DB' is not configured in wrangler.toml / dashboard.");
  }
  return env.DB;
}
