import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import api from "../services/api";

function EditEvent() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    location: "",
    startDate: "",
    endDate: "",
    capacity: 1,
  });

  const [message, setMessage] = useState("Loading event...");

  useEffect(() => {
    const fetchEvent = async () => {
      try {
        const response = await api.get(`/Events/${id}`);
        const event = response.data;

        setFormData({
          title: event.title,
          description: event.description,
          location: event.location,
          startDate: event.startDate.slice(0, 16),
          endDate: event.endDate.slice(0, 16),
          capacity: event.capacity,
        });

        setMessage("");
      } catch (error) {
        setMessage("Unable to load event.");
      }
    };

    fetchEvent();
  }, [id]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await api.put(`/Events/${id}`, {
        ...formData,
        capacity: Number(formData.capacity),
      });

      alert("Event updated successfully!");
      navigate("/manage-events");
    } catch (error) {
      setMessage(
        error.response?.data?.message || "Unable to update event."
      );
    }
  };

  return (
    <div>
      <h1>Edit Event</h1>

      {message && <p>{message}</p>}

      {!message && (
        <form onSubmit={handleSubmit}>
          <input name="title" value={formData.title}
            onChange={handleChange} required />
          <br /><br />

          <textarea name="description" value={formData.description}
            onChange={handleChange} required />
          <br /><br />

          <input name="location" value={formData.location}
            onChange={handleChange} required />
          <br /><br />

          <label>Start Date:</label>
          <input type="datetime-local" name="startDate"
            value={formData.startDate} onChange={handleChange} required />
          <br /><br />

          <label>End Date:</label>
          <input type="datetime-local" name="endDate"
            value={formData.endDate} onChange={handleChange} required />
          <br /><br />

          <input type="number" name="capacity" min="1"
            value={formData.capacity} onChange={handleChange} required />
          <br /><br />

          <button type="submit">Update Event</button>
        </form>
      )}
    </div>
  );
}

export default EditEvent;