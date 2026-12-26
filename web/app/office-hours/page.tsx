
import { db } from "@/db/client";
import BookButton from "./BookButton";

export default async function OfficeHours() {
  // Fetch all slots and their bookings in one relational query.
  const slots = await db.query.slots.findMany({
    with: {
      bookings: true,
    },
  });

  return (
    <section>
      <h2>Office Hours</h2>
      <p>View the available office hours and book a session.</p>

      <table>
        <thead>
          <tr>
            <th>Day</th>
            <th>Start Time</th>
            <th>End Time</th>
            <th>Room</th>
            <th>Capacity</th>
            <th>Bookings</th>
            <th>Booking</th>
          </tr>
        </thead>

        <tbody>
          {slots.map((slot) => (
            <tr key={slot.id}>
              <td>{slot.day}</td>
              <td>{slot.start}</td>
              <td>{slot.end}</td>
              <td>{slot.room}</td>
              <td>{slot.capacity}</td>
              <td>
                {slot.bookings.length} / {slot.capacity}
              </td>
              <td>
                <BookButton />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}
