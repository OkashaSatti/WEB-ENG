import { eq } from "drizzle-orm";

import { db } from "@/db/client";
import { bookings, slots, users } from "@/db/schema";
import { requireInstructor } from "@/lib/auth";
import { cancelBooking } from "./actions";

export default async function InstructorPage() {
  await requireInstructor();

  const allBookings = await db
    .select({
      id: bookings.id,
      student: bookings.student,
      day: slots.day,
      start: slots.start,
      end: slots.end,
      room: slots.room,
      name: users.name,
      email: users.email,
    })
    .from(bookings)
    .leftJoin(slots, eq(bookings.slotId, slots.id))
    .leftJoin(users, eq(bookings.userId, users.id));

  return (
    <section>
      <h1>Instructor Dashboard</h1>
      <h2>All Student Bookings</h2>

      {allBookings.length === 0 ? (
        <p>No bookings found.</p>
      ) : (
        allBookings.map((booking) => (
          <div key={booking.id}>
            <h3>Booking #{booking.id}</h3>

            <p>Student: {booking.name ?? booking.student}</p>
            <p>Email: {booking.email ?? "Unknown"}</p>
            <p>Day: {booking.day}</p>
            <p>Time: {booking.start} - {booking.end}</p>
            <p>Room: {booking.room}</p>

            <form action={cancelBooking}>
              <input
                type="hidden"
                name="bookingId"
                value={booking.id}
              />
              <button type="submit">Cancel Booking</button>
            </form>
          </div>
        ))
      )}
    </section>
  );
}