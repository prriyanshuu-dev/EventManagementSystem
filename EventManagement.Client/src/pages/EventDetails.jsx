import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import api from "../services/api";

function EventDetails() {
  const { id } = useParams();

  const [event, setEvent] = useState(null);
  const [message, setMessage] = useState("Loading event details...");

  useEffect(() => {
    const fetchEvent = async () => {
      try {
        const response = await api.get(`/Events/${id}`);
        setEvent(response.data);
        setMessage("");
      } catch (error) {
        setMessage("Unable to load event details.");
      }
    };

    fetchEvent();
  }, [id]);

  const formatDate = (date) => {
    if (!date) return "Not available";

    const parsedDate = new Date(date);

    if (isNaN(parsedDate.getTime())) return "Not available";

    return parsedDate.toLocaleString("en-IN", {
      day: "numeric",
      month: "long",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  if (message) {
    return (
      <div className="page-container">
        <div className="details-message card">
          <span>⏳</span>
          <p>{message}</p>
          <Link to="/events">← Back to Events</Link>
        </div>
      </div>
    );
  }

  if (!event) return null;

  return (
    <div className="page-container event-details-page">
      <Link to="/events" className="details-back-link">
        ← Back to Events
      </Link>

      <section className="details-hero">
        <div className="details-hero-content">
          <span className="events-eyebrow">EVENT DETAILS • #{event.id}</span>

          <h1>{event.title}</h1>

          <p>Everything you need to know about this event.</p>

          <span
            className={`details-status status-${event.status?.toLowerCase()}`}
          >
            {event.status}
          </span>
        </div>

        <div className="details-hero-art">
          <div className="details-art-circle"></div>
          <div className="details-tech-logo">
            <span className="tech-logo-bracket">&lt;/&gt;</span>
            <small>TECH EVENT</small>
          </div>
        </div>
      </section>

      <div className="details-content-grid">
        <section className="details-main-card card">
          <span className="form-eyebrow">ABOUT THIS EVENT</span>
          <h2>Event Overview</h2>

          <p className="details-description">
            {event.description || "No description available."}
          </p>
        </section>

        <aside className="details-info-card card">
          <span className="form-eyebrow">EVENT INFORMATION</span>
          <h2>Quick Details</h2>

          <div className="details-info-item">
            <span className="details-info-icon">📍</span>
            <div>
              <small>Location</small>
              <strong>{event.location || "Not specified"}</strong>
            </div>
          </div>

          <div className="details-info-item">
            <span className="details-info-icon">📅</span>
            <div>
              <small>Start Date</small>
              <strong>{formatDate(event.startDate)}</strong>
            </div>
          </div>

          <div className="details-info-item">
            <span className="details-info-icon">🕒</span>
            <div>
              <small>End Date</small>
              <strong>{formatDate(event.endDate)}</strong>
            </div>
          </div>

          <div className="details-info-item">
            <span className="details-info-icon">👥</span>
            <div>
              <small>Total Capacity</small>
              <strong>{event.capacity} People</strong>
            </div>
          </div>

          <div className="details-info-item">
            <span className="details-info-icon">✨</span>
            <div>
              <small>Event Status</small>
              <strong>{event.status}</strong>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}

export default EventDetails;
