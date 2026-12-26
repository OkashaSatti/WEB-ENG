import { PGlite } from "@electric-sql/pglite";

const client = new PGlite(
  "C:/Users/USER/AppData/Local/lab09-pglite-test"
);

try {
  await client.waitReady;

  console.log("Testing database constraints...\n");

  // Test 1: Invalid capacity
  try {
    await client.query(`
      INSERT INTO slots (day, start, "end", room, capacity)
      VALUES ('Saturday', '10:00', '11:00', 'Room 214', 0);
    `);
    console.log("FAIL: Invalid capacity was accepted.");
  } catch {
    console.log("PASS: Zero capacity rejected.");
  }

  // Test 2: Duplicate day
  try {
    await client.query(`
      INSERT INTO slots (day, start, "end", room, capacity)
      VALUES ('Monday', '12:00', '13:00', 'Room 214', 2);
    `);
    console.log("FAIL: Duplicate day was accepted.");
  } catch {
    console.log("PASS: Duplicate day rejected.");
  }

  // Test 3: Duplicate student booking
  try {
    await client.query(`
      INSERT INTO bookings (slot_id, student)
      VALUES (1, 'Test Student');
    `);

    await client.query(`
      INSERT INTO bookings (slot_id, student)
      VALUES (1, 'Test Student');
    `);

    console.log("FAIL: Duplicate booking was accepted.");
  } catch {
    console.log("PASS: Duplicate student booking rejected.");
  }

  // Test 4: Invalid slot reference
  try {
    await client.query(`
      INSERT INTO bookings (slot_id, student)
      VALUES (9999, 'Another Student');
    `);
    console.log("FAIL: Invalid slot reference was accepted.");
  } catch {
    console.log("PASS: Invalid slot reference rejected.");
  }

} catch (error) {
  console.error("TEST ERROR:", error);
} finally {
  await client.close();
}