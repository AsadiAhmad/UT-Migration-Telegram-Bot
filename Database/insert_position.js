// Database/insert_position.js
import { getDb } from "./connection.js";

export async function insertPosition(env, { university, country, degree, fund, language, link }) {
  const db = getDb(env);

  const result = await db
    .prepare(
      `INSERT INTO positions (university, country, degree, fund, language, link)
       VALUES (?, ?, ?, ?, ?, ?)`
    )
    .bind(university, country, degree, fund, language, link)
    .run();

  return result.success; // true on success
}
