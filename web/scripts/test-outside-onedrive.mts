import { PGlite } from "@electric-sql/pglite";

const client = new PGlite(
  "C:/Users/USER/AppData/Local/lab09-pglite-test"
);

try {
  await client.waitReady;

  console.log("SUCCESS: External database initialized.");

  await client.query(`
    CREATE TABLE test_table (
      id SERIAL PRIMARY KEY,
      name TEXT NOT NULL
    );
  `);

  await client.query(`
    INSERT INTO test_table (name)
    VALUES ('Lab 09 Test');
  `);

  const result = await client.query(
    "SELECT * FROM test_table;"
  );

  console.log(result.rows);

} catch (error) {
  console.error("DATABASE ERROR:");
  console.error(error);
} finally {
  await client.close();
}