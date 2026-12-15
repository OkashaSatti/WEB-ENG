import { getSlots } from "@/lib/slots";
import BookButton from "./BookButton";

export default async function OfficeHours() {
  const slots = await getSlots();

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
            <th>Booking</th>
          </tr>
        </thead>

        <tbody>
          {slots.map((slot) => (
            <tr key={slot.id}>
              <td>{slot.day}</td>
              <td>{slot.startTime}</td>
              <td>{slot.endTime}</td>
              <td>{slot.room}</td>
              <td><BookButton /></td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}
