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

      const response = await api.put(`/Bookings/cancel/${bookingId}`, {
        cancellationReason: cancellationReason,
      });

      alert(response.data.message);
      await fetchBookings();
    } catch (error) {
      alert(error.response?.data?.message || "Cancellation failed.");
    }
  };

  const confirmedCount = bookings.filter(
    (booking) => booking.status === "Confirmed",
  ).length;

  const cancelledCount = bookings.filter(
    (booking) => booking.status === "Cancelled",
  ).length;

  return (
    <div className="page-container my-bookings-page">
      <section className="bookings-header">
        <div>
          <span className="events-eyebrow">YOUR EVENT JOURNEY</span>
          <h1>
            My <span>Bookings.</span>
          </h1>
          <p>All your event reservations, together in one place.</p>
        </div>

        <div className="bookings-header-art">🎟️</div>
      </section>

      <div className="bookings-stats">
        <div className="booking-stat-card">
          <div className="booking-stat-icon purple">📋</div>
          <div>
            <h2>{bookings.length}</h2>
            <p>Total Bookings</p>
          </div>
        </div>

        <div className="booking-stat-card">
          <div className="booking-stat-icon green">✓</div>
          <div>
            <h2>{confirmedCount}</h2>
            <p>Confirmed</p>
          </div>
        </div>

        <div className="booking-stat-card">
          <div className="booking-stat-icon orange">↶</div>
          <div>
            <h2>{cancelledCount}</h2>
            <p>Cancelled</p>
          </div>
        </div>
      </div>

      <div className="bookings-section-heading">
        <div>
          <h2>Booking History</h2>
          <p>Manage and track your reservations.</p>
        </div>
      </div>

      {message && <div className="bookings-message">{message}</div>}

      {!message && bookings.length === 0 && (
        <div className="bookings-empty-state card">
          <div>🎫</div>
          <h2>No bookings yet</h2>
          <p>
            You haven't booked any events. Explore events and find something
            exciting!
          </p>
          <a href="/events" className="bookings-explore-button">
            Explore Events →
          </a>
        </div>
      )}

      <div className="bookings-list">
        {bookings.map((booking, index) => (
          <div className="booking-card card" key={booking.id}>
            <div className="booking-card-main">
              <div className="booking-ticket-icon">
                {["💻", "🤖", "⚙️", "🔐", "📊", "🌐", "🧠", "📡"][index % 8]}
              </div>

              <div className="booking-event-info">
                <span className="booking-reference">BOOKING #{booking.id}</span>
                <h3>{booking.eventTitle}</h3>
                <p>📍 {booking.location}</p>
              </div>
            </div>

            <div className="booking-card-actions">
              <span
                className={`booking-status ${
                  booking.status === "Confirmed" ? "confirmed" : "cancelled"
                }`}
              >
                {booking.status}
              </span>

              {booking.status === "Confirmed" && (
                <button
                  className="booking-cancel-button"
                  onClick={() => handleCancel(booking.id)}
                >
                  Cancel Booking
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default MyBookings;
