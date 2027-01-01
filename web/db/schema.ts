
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

// Office hour slots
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
  (table) => [
    check("capacity_positive", sql`${table.capacity} > 0`),
  ]
);

// Users
export const users = pgTable("users", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  email: text("email").notNull().unique(),
  passwordHash: text("password_hash").notNull(),
  role: text("role").notNull().default("student"),
});

// Bookings
export const bookings = pgTable(
  "bookings",
  {
    id: serial("id").primaryKey(),
    slotId: integer("slot_id")
      .notNull()
      .references(() => slots.id),
    student: text("student").notNull(),
    userId: integer("user_id").references(() => users.id),
  },
  (table) => [
    unique("one_booking_per_student").on(
      table.slotId,
      table.student
    ),
  ]
);

// Feedback
export const feedback = pgTable("feedback", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  message: text("message").notNull(),
  createdAt: timestamp("created_at")
    .notNull()
    .defaultNow(),
});

// Sessions
export const sessions = pgTable("sessions", {
  id: text("id").primaryKey(),
  userId: integer("user_id")
    .notNull()
    .references(() => users.id, {
      onDelete: "cascade",
    }),
  expiresAt: timestamp("expires_at", {
    withTimezone: true,
  }).notNull(),
});

// Relations
export const slotsRelations = relations(slots, ({ many }) => ({
  bookings: many(bookings),
}));

export const bookingsRelations = relations(bookings, ({ one }) => ({
  slot: one(slots, {
    fields: [bookings.slotId],
    references: [slots.id],
  }),
  user: one(users, {
    fields: [bookings.userId],
    references: [users.id],
  }),
}));

export const usersRelations = relations(users, ({ many }) => ({
  sessions: many(sessions),
  bookings: many(bookings),
}));

export const sessionsRelations = relations(sessions, ({ one }) => ({
  user: one(users, {
    fields: [sessions.userId],
    references: [users.id],
  }),
}));
