import { useEffect, useState } from "react";
import api from "../services/api";

function MyBookings() {
  const [bookings, setBookings] = useState([]);
  const [message, setMessage] = useState("Loading bookings...");

  const fetchBookings = async () => {
    try {
      const response = await api.get("/Bookings/my-bookings");
      setBookings(response.data);
      setMessage("");
    } catch (error) {
      setMessage("Unable to load bookings.");
    }
  };

  useEffect(() => {
    fetchBookings();
  }, []);

  const handleCancel = async (bookingId) => {
    try {
      const cancellationReason = window.prompt(
        "Enter cancellation reason (optional):",
      );

      if (cancellationReason === null) return;

      await api.put(`/Bookings/cancel/${bookingId}`, {
        cancellationReason: cancellationReason,
      });
      alert(response.data.message);
      fetchBookings();
    } catch (error) {
      alert(error.response?.data?.message || "Cancellation failed.");
    }
  };

  return (
    <div>
      <h1>My Bookings</h1>

      {message && <p>{message}</p>}

      {bookings.map((booking) => (
        <div key={booking.id}>
          <h2>{booking.eventTitle}</h2>
          <p>Location: {booking.location}</p>
          <p>Status: {booking.status}</p>

          {booking.status === "Confirmed" && (
            <button onClick={() => handleCancel(booking.id)}>
              Cancel Booking
            </button>
          )}

          <hr />
        </div>
      ))}
    </div>
  );
}

export default MyBookings;
