
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../services/api";

function ManageEvents() {
  const [events, setEvents] = useState([]);
  const [message, setMessage] = useState("Loading events...");

  const fetchEvents = async () => {
    try {
      const response = await api.get("/Events");
      setEvents(response.data);
      setMessage("");
    } catch (error) {
      setMessage("Unable to load events.");
    }
  };

  useEffect(() => {
    fetchEvents();
  }, []);

  const handleDelete = async (eventId) => {
    if (!window.confirm("Are you sure you want to delete this event?")) {
      return;
    }

    try {
      await api.delete(`/Events/${eventId}`);
      alert("Event deleted successfully!");
      fetchEvents();
    } catch (error) {
      alert(error.response?.data?.message || "Unable to delete event.");
    }
  };

  const handleStatusUpdate = async (event, status) => {
    try {
      await api.put(`/Events/${event.id}`, {
        title: event.title,
        description: event.description,
        location: event.location,
        startDate: event.startDate,
        endDate: event.endDate,
        capacity: event.capacity,
        status,
      });

      alert("Event status updated successfully!");
      fetchEvents();
    } catch (error) {
      alert(error.response?.data?.message || "Unable to update status.");
    }
  };

  const formatDate = (date) => {
    if (!date) return "Not available";

    return new Date(date).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  };

  const getStatusClass = (status) => {
    if (status === "Published") return "published";
    if (status === "Cancelled") return "cancelled";
    return "draft";
  };

  return (
    <div className="page-container manage-events-page">

      <section className="manage-events-header">
        <div>
          <span className="events-eyebrow">YOUR EVENT CONTROL CENTER</span>
          <h1>Manage Your <span>Events.</span></h1>
          <p>Keep track of your events, update their status and manage everything in one place.</p>
        </div>

        <div className="manage-header-art">📋</div>
      </section>

      <div className="manage-events-toolbar">
        <div>
          <h2>All Events</h2>
          <p>{events.length} event{events.length !== 1 ? "s" : ""} in your list</p>
        </div>

        <Link to="/create-event" className="manage-create-button">
          + Create Event
        </Link>
      </div>

      {message && (
        <div className="manage-message">{message}</div>
      )}

      {!message && events.length === 0 && (
        <div className="manage-empty-state card">
          <div>🎉</div>
          <h2>No events yet</h2>
          <p>Create your first event to get started.</p>
          <Link to="/create-event" className="manage-create-button">
            Create Your First Event
          </Link>
        </div>
      )}

      <div className="manage-events-grid">
        {events.map((event) => (
          <div className="manage-event-card card" key={event.id}>

            <div className="manage-event-top">
              <span className="manage-event-id">EVENT #{event.id}</span>
              <span className={`manage-status-badge ${getStatusClass(event.status)}`}>
                {event.status}
              </span>
            </div>

            <h3>{event.title}</h3>
            <p className="manage-event-description">{event.description}</p>

            <div className="manage-event-details">
              <div>
                <span>📍</span>
                {event.location}
              </div>
              <div>
                <span>📅</span>
                {formatDate(event.startDate)}
              </div>
              <div>
                <span>👥</span>
                Capacity: {event.capacity}
              </div>
            </div>

            <div className="manage-status-control">
              <label htmlFor={`status-${event.id}`}>Update Event Status</label>
              <select
                id={`status-${event.id}`}
                value={event.status}
                onChange={(e) => handleStatusUpdate(event, e.target.value)}
              >
                <option value="Draft">Draft</option>
                <option value="Published">Published</option>
                <option value="Cancelled">Cancelled</option>
              </select>
            </div>

            <div className="manage-event-actions">
              <Link to={`/edit-event/${event.id}`} className="manage-edit-button">
                ✎ Edit Event
              </Link>

              <button
                className="manage-delete-button"
                onClick={() => handleDelete(event.id)}
              >
                Delete
              </button>
            </div>

          </div>
        ))}
      </div>

    </div>
  );
}

export default ManageEvents;
