import { db, client } from "../db/client";
import { slots } from "../db/schema";

try {
  await client.waitReady;

  const existing = await db.select().from(slots);

  if (existing.length === 0) {
    await db.insert(slots).values([
      { day: "Monday", start: "10:00", end: "11:00", room: "Room 214", capacity: 2 },
      { day: "Tuesday", start: "12:00", end: "13:00", room: "Room 214", capacity: 3 },
      { day: "Wednesday", start: "14:00", end: "15:00", room: "Room 214", capacity: 2 },
      { day: "Thursday", start: "10:00", end: "11:00", room: "Lab 3", capacity: 4 },
      { day: "Friday", start: "11:00", end: "12:00", room: "Lab 3", capacity: 3 },
    ]);

    console.log("Five office-hour slots inserted.");
  } else {
    console.log("Slots already exist. Skipping duplicate seed.");
  }

  console.table(await db.select().from(slots));
} catch (error) {
  console.error("SEED ERROR:", error);
  process.exitCode = 1;
} finally {
  await client.close();
}