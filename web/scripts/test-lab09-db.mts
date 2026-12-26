import { PGlite } from "@electric-sql/pglite";

const client = new PGlite(
  "C:/Users/USER/AppData/Local/lab09-pglite-test"
);

try {
  await client.waitReady;

  console.log("SUCCESS: Lab 09 database initialized.");

  const result = await client.query("SELECT version();");
  console.log(result.rows);

  const tables = await client.query(`
    SELECT tablename
    FROM pg_tables
    WHERE schemaname = 'public';
  `);

  console.log("Database tables:");
  console.log(tables.rows);

} catch (error) {
  console.error("LAB 09 DATABASE ERROR:");
  console.error(error);
} finally {
  await client.close();
}