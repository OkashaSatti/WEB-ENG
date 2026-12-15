import { submitFeedback } from "./actions";

export default function Feedback() {
  return (
    <section>
      <h2>Send Feedback</h2>
      <p>We welcome your feedback and suggestions.</p>

      <form action={submitFeedback}>
        <div>
          <label htmlFor="name">Your Name:</label>
          <input
            type="text"
            id="name"
            name="name"
            required
          />
        </div>

        <div>
          <label htmlFor="message">Your Feedback:</label>
          <textarea
            id="message"
            name="message"
            required
          />
        </div>

        <button type="submit">Submit Feedback</button>
      </form>
    </section>
  );
}
