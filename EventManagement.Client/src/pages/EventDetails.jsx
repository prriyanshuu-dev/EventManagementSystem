
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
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

  if (message) return <p>{message}</p>;
  if (!event) return null;

  return (
    <div>
      <h1>{event.title}</h1>

      <p><strong>Description:</strong> {event.description}</p>
      <p><strong>Location:</strong> {event.location}</p>
      <p><strong>Start Date:</strong> {new Date(event.startDate).toLocaleString()}</p>
      <p><strong>End Date:</strong> {new Date(event.endDate).toLocaleString()}</p>
      <p><strong>Capacity:</strong> {event.capacity}</p>
      <p><strong>Status:</strong> {event.status}</p>
    </div>
  );
}

export default EventDetails;
