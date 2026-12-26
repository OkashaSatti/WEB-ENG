import {
  pgTable,
  serial,
  text,
  integer,
  timestamp,
  unique,
  check,
} from "drizzle-orm/pg-core";

import { relations, sql } from "drizzle-orm";

// Office-hour slots table
export const slots = pgTable(
  "slots",
  {
    id: serial("id").primaryKey(),
    day: text("day").notNull().unique(),
    start: text("start").notNull(),
    end: text("end").notNull(),
    room: text("room").notNull(),
    capacity: integer("capacity").notNull(),
  },
  (t) => [
    check("capacity_positive", sql`${t.capacity} > 0`),
  ]
);

// Bookings table
export const bookings = pgTable(
  "bookings",
  {
    id: serial("id").primaryKey(),
    slotId: integer("slot_id")
      .notNull()
      .references(() => slots.id),
    student: text("student").notNull(),
  },
  (t) => [
    unique("one_booking_per_student").on(t.slotId, t.student),
  ]
);

// Feedback table
export const feedback = pgTable("feedback", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  message: text("message").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

// Relationships
export const slotsRelations = relations(slots, ({ many }) => ({
  bookings: many(bookings),
}));

export const bookingsRelations = relations(bookings, ({ one }) => ({
  slot: one(slots, {
    fields: [bookings.slotId],
    references: [slots.id],
  }),
}));