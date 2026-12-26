import { PGlite } from "@electric-sql/pglite";

const client = new PGlite(
  "C:/Users/USER/AppData/Local/lab09-pglite-test"
);

try {
  await client.waitReady;

  console.log("Testing booking transactions...\n");

  // Successful transaction
  await client.transaction(async (tx) => {
    await tx.query(
      `INSERT INTO bookings (slot_id, student)
       VALUES (1, 'Transaction Student');`
    );
  });

  console.log("PASS: Successful booking transaction.");

  // Failed transaction and rollback
  try {
    await client.transaction(async (tx) => {
      await tx.query(
        `INSERT INTO bookings (slot_id, student)
         VALUES (2, 'Rollback Student');`
      );

      // This duplicate booking should fail.
      await tx.query(
        `INSERT INTO bookings (slot_id, student)
         VALUES (2, 'Rollback Student');`
      );
    });

    console.log("FAIL: Expected transaction failure.");
  } catch {
    console.log("PASS: Failed transaction rolled back.");
  }

  // Verify rollback
  const result = await client.query(
    `SELECT * FROM bookings
     WHERE student = 'Rollback Student';`
  );

  if (result.rows.length === 0) {
    console.log("PASS: No partial booking remains.");
  } else {
    console.log("FAIL: Partial booking found.");
  }

} catch (error) {
  console.error("TRANSACTION TEST ERROR:", error);
} finally {
  await client.close();
}