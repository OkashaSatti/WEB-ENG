import { PGlite } from "@electric-sql/pglite";

const client = new PGlite("./data/pglite-test");

try {
  await client.waitReady;

  console.log("SUCCESS: Persistent PGlite initialized.");

  await client.query(`
    CREATE TABLE test_table (
      id SERIAL PRIMARY KEY,
      name TEXT NOT NULL
    );
  `);

  await client.query(`
    INSERT INTO test_table (name)
    VALUES ('Database Test');
  `);

  const result = await client.query(
    "SELECT * FROM test_table;"
  );

  console.log("Database records:");
  console.log(result.rows);

} catch (error) {
  console.error("PERSISTENT DATABASE ERROR:");
  console.error(error);
} finally {
  await client.close();
}