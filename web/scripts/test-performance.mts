
import { PGlite } from "@electric-sql/pglite";

const client = new PGlite(
  "C:/Users/USER/AppData/Local/lab09-pglite-test"
);

try {
  await client.waitReady;

  console.log("TASK 5: Query Performance Testing\n");

  // Add sample data for a meaningful comparison.
  await client.query(`
    INSERT INTO feedback (name, message)
    SELECT
      'Student ' || i,
      'Performance testing record ' || i
    FROM generate_series(1, 5000) AS i;
  `);

  console.log("5000 sample feedback records inserted.");

  // Query before indexing.
  console.log("\n1. Query plan BEFORE indexing:");

  const before = await client.query(`
    EXPLAIN ANALYZE
    SELECT * FROM feedback
    WHERE name = 'Student 2500';
  `);

  console.log(before.rows);

  // Create an index.
  await client.query(`
    CREATE INDEX IF NOT EXISTS feedback_name_idx
    ON feedback(name);
  `);

  console.log("\nIndex created successfully.");

  // Update table statistics.
  await client.query(`ANALYZE feedback;`);

  // Query after indexing.
  console.log("\n2. Query plan AFTER indexing:");

  const after = await client.query(`
    EXPLAIN ANALYZE
    SELECT * FROM feedback
    WHERE name = 'Student 2500';
  `);

  console.log(after.rows);

  console.log("\nTask 5 performance comparison completed.");

} catch (error) {
  console.error("PERFORMANCE TEST ERROR:", error);
} finally {
  await client.close();
}
