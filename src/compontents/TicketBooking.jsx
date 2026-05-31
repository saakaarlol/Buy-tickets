import React from "react";

function TicketBooking() {
  return (
    <div>
      <h2>Ticket Booking</h2>

      <form>
        <label>Name:</label>
        <input type="text" />
        <br />
        <br />

        <label>Email:</label>
        <input type="email" />
        <br />
        <br />

        <label>Number of Tickets:</label>
        <input type="number" />
        <br />
        <br />

        <button type="submit">Book Ticket</button>
      </form>
    </div>
  );
}

export default TicketBooking;