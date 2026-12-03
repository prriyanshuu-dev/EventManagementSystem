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
  const handleStatusUpdate = async (event) => {
    try {
      await api.put(`/Events/${event.id}`, {
        title: event.title,
        description: event.description,
        location: event.location,
        startDate: event.startDate,
        endDate: event.endDate,
        capacity: event.capacity,
        status: event.status,
      });

      alert("Event status updated successfully!");
      fetchEvents();
    } catch (error) {
      alert(error.response?.data?.message || "Unable to update status.");
    }
  };
  return (
    <div>
      <h1>Manage Events</h1>

      {message && <p>{message}</p>}

      {events.map((event) => (
        <div key={event.id}>
          <h2>{event.title}</h2>
          <p>{event.description}</p>
          <p>Location: {event.location}</p>
          <p>Capacity: {event.capacity}</p>
          <p>Status: {event.status}</p>
          <label>Change Status: </label>
          <select
            value={event.status}
            onChange={(e) =>
              handleStatusUpdate({
                ...event,
                status: e.target.value,
              })
            }
          >
            <option value="Draft">Draft</option>
            <option value="Published">Published</option>
            <option value="Cancelled">Cancelled</option>
          </select>
          <Link to={`/edit-event/${event.id}`}>
            <button>Edit Event</button>
          </Link>{" "}
          <button onClick={() => handleDelete(event.id)}>Delete Event</button>
          <hr />
        </div>
      ))}
    </div>
  );
}

export default ManageEvents;
