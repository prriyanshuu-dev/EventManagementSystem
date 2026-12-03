import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../services/api";

function Events() {
  const [events, setEvents] = useState([]);
  const [message, setMessage] = useState("Loading events...");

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

  return (
    <div>
      <h1>Available Events</h1>
      <Link to="/my-bookings">My Bookings</Link>

      {message && <p>{message}</p>}

      {events.map((event) => (
        <div key={event.id}>
          <h2>{event.title}</h2>
          <Link to={`/events/${event.id}`}>View Details</Link>
          <p>
            {event.description?.length > 100
              ? event.description.slice(0, 100) + "..."
              : event.description}
          </p>
          <p>Location: {event.location}</p>
          <p>Capacity: {event.capacity}</p>
          <p>Status: {event.status}</p>

          {event.status === "Published" && (
            <button onClick={() => handleBooking(event.id)}>Book Now</button>
          )}

          <hr />
        </div>
      ))}
    </div>
  );
}

export default Events;
