import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../services/api";

function Events() {
  const [events, setEvents] = useState([]);
  const [message, setMessage] = useState("Loading events...");

  const role = localStorage.getItem("role");

  useEffect(() => {
    const fetchEvents = async () => {
      try {
        const response = await api.get("/Events");
        setEvents(response.data);
        setMessage("");
      } catch (error) {
        setMessage("Unable to load events.");
      }
    };

    fetchEvents();
  }, []);

  const handleBooking = async (eventId) => {
    try {
      const response = await api.post("/Bookings", {
        eventId: eventId,
      });

      alert(response.data.message);
    } catch (error) {
      alert(error.response?.data?.message || "Booking failed.");
    }
  };

  const formatDate = (date) => {
    if (!date) return "Date TBA";

    const parsedDate = new Date(date);

    if (isNaN(parsedDate.getTime())) return "Date TBA";

    return parsedDate.toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  };

  let eventNumber = 0;

  return (
    <div className="page-container events-page">
      <section className="events-hero">
        <div className="events-hero-content">
          <span className="events-eyebrow">
            DISCOVER • EXPERIENCE • CONNECT
          </span>

          <h1>
            Find your next
            <br />
            <span>great experience.</span>
          </h1>

          <p>
            Explore exciting events, meet amazing people and make memories worth
            remembering.
          </p>

          <a href="#event-list" className="events-explore-button">
            Explore Events <span>↓</span>
          </a>
        </div>

        <div className="events-hero-art">
          <div className="hero-circle hero-circle-one"></div>
          <div className="hero-circle hero-circle-two"></div>

          <div className="hero-floating-card">
            <span>🎉</span>
            <div>
              <strong>Something exciting!</strong>
              <small>Your next adventure awaits</small>
            </div>
          </div>

          <div className="hero-ticket-decoration">
            <span>EMS</span>
            <small>EVENT PASS</small>
          </div>
        </div>
      </section>

      <section id="event-list" className="events-list-section">
        <div className="events-section-heading">
          <div>
            <span className="form-eyebrow">WHAT'S HAPPENING</span>
            <h2 className="page-heading">Explore Events</h2>
            <p className="page-subtitle">
              Find something interesting and be part of it.
            </p>
          </div>

          {role === "Participant" && (
            <Link to="/my-bookings" className="my-bookings-button">
              My Bookings →
            </Link>
          )}
        </div>

        {message && <p className="events-message">{message}</p>}

        {!message && events.length === 0 && (
          <div className="events-empty card">
            <span>🎈</span>
            <h3>No events available yet</h3>
            <p>New experiences will appear here soon. Stay tuned!</p>
          </div>
        )}

        <div className="events-grid">
          {events.map((event, index) => {
            const isCancelled = event.status?.toLowerCase() === "cancelled";

            const displayNumber = isCancelled ? null : ++eventNumber;

            return (
              <div className="event-card" key={event.id}>
                <div className={`event-card-cover cover-${index % 4}`}>
                  <div className="event-cover-decoration"></div>

                  <div className="event-card-icon">
                    {
                      [
                        "💻",
                        "⌨️",
                        "🤖",
                        "🧠",
                        "⚙️",
                        "🔬",
                        "🖥️",
                        "📡",
                        "🔐",
                        "📊",
                        "🌐",
                        "🛠️",
                      ][index % 12]
                    }
                  </div>

                  <span
                    className={`event-status status-${event.status?.toLowerCase()}`}
                  >
                    {event.status}
                  </span>

                  <span className="event-cover-number">
                    {isCancelled
                      ? "CANCELLED EVENT"
                      : `EVENT #${displayNumber}`}
                  </span>
                </div>

                <div className="event-card-content">
                  <h3>{event.title}</h3>

                  <p className="event-description">
                    {event.description?.length > 110
                      ? event.description.slice(0, 110) + "..."
                      : event.description}
                  </p>

                  <div className="event-info">
                    <span>📍 {event.location}</span>
                    <span>📅 {formatDate(event.startDate)}</span>
                    <span>👥 Capacity: {event.capacity}</span>
                  </div>

                  <div className="event-card-actions">
                    <Link
                      to={`/events/${event.id}`}
                      className="event-details-button"
                    >
                      View Details
                    </Link>

                    {role === "Participant" && event.status === "Published" && (
                      <button
                        className="event-book-button"
                        onClick={() => handleBooking(event.id)}
                      >
                        Book Now →
                      </button>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}

export default Events;
