import { eq, and } from "drizzle-orm";

import { db } from "../db/client";
import {
  bookings,
  slots,
  users,
} from "../db/schema";

import { hashPassword } from "../lib/password";

const passwordHash = hashPassword("password123");

// Create test users if they do not already exist
const testUsers = [
  {
    name: "Sara",
    email: "sara@example.com",
    passwordHash,
    role: "student",
  },
  {
    name: "Omar",
    email: "omar@example.com",
    passwordHash,
    role: "student",
  },
  {
    name: "Ms Dar",
    email: "dar@example.com",
    passwordHash,
    role: "instructor",
  },
];

for (const user of testUsers) {
  const [existing] = await db
    .select()
    .from(users)
    .where(eq(users.email, user.email));

  if (!existing) {
    await db.insert(users).values(user);
  }
}

// Find Sara and Omar
const [sara] = await db
  .select()
  .from(users)
  .where(eq(users.email, "sara@example.com"));

const [omar] = await db
  .select()
  .from(users)
  .where(eq(users.email, "omar@example.com"));

// Find Tuesday and Thursday slots
const [tuesday] = await db
  .select()
  .from(slots)
  .where(eq(slots.day, "Tuesday"));

const [thursday] = await db
  .select()
  .from(slots)
  .where(eq(slots.day, "Thursday"));

if (!sara || !omar || !tuesday || !thursday) {
  throw new Error(
    "Required users or slots were not found. Run the original seed script first."
  );
}

// Create Sara's booking if missing
const [saraBooking] = await db
  .select()
  .from(bookings)
  .where(
    and(
      eq(bookings.slotId, tuesday.id),
      eq(bookings.student, "Sara")
    )
  );

if (!saraBooking) {
  await db.insert(bookings).values({
    slotId: tuesday.id,
    student: "Sara",
    userId: sara.id,
  });
} else if (saraBooking.userId !== sara.id) {
  await db
    .update(bookings)
    .set({ userId: sara.id })
    .where(eq(bookings.id, saraBooking.id));
}

// Create Omar's booking if missing
const [omarBooking] = await db
  .select()
  .from(bookings)
  .where(
    and(
      eq(bookings.slotId, thursday.id),
      eq(bookings.student, "Omar")
    )
  );

if (!omarBooking) {
  await db.insert(bookings).values({
    slotId: thursday.id,
    student: "Omar",
    userId: omar.id,
  });
} else if (omarBooking.userId !== omar.id) {
  await db
    .update(bookings)
    .set({ userId: omar.id })
    .where(eq(bookings.id, omarBooking.id));
}

// Display booking IDs
const rows = await db
  .select({
    id: bookings.id,
    student: bookings.student,
    slot: bookings.slotId,
    userId: bookings.userId,
  })
  .from(bookings)
  .where(
    and(
      eq(bookings.userId, sara.id),
      eq(bookings.student, "Sara")
    )
  );

const omarRows = await db
  .select({
    id: bookings.id,
    student: bookings.student,
    slot: bookings.slotId,
    userId: bookings.userId,
  })
  .from(bookings)
  .where(
    and(
      eq(bookings.userId, omar.id),
      eq(bookings.student, "Omar")
    )
  );

console.log("Sara's booking:");
console.table(rows);

console.log("Omar's booking:");
console.table(omarRows);