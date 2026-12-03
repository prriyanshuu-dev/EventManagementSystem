import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";

function CreateEvent() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    location: "",
    startDate: "",
    endDate: "",
    capacity: 1,
  });

  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await api.post("/Events", {
        ...formData,
        capacity: Number(formData.capacity),
      });

      setMessage("Event created successfully!");
      navigate("/events");
    } catch (error) {
      setMessage(
        error.response?.data?.message || "Unable to create event."
      );
    }
  };

  return (
    <div>
      <h1>Create New Event</h1>

      <form onSubmit={handleSubmit}>
        <input name="title" placeholder="Event Title"
          value={formData.title} onChange={handleChange} required />
        <br /><br />

        <textarea name="description" placeholder="Description"
          value={formData.description} onChange={handleChange} required />
        <br /><br />

        <input name="location" placeholder="Location"
          value={formData.location} onChange={handleChange} required />
        <br /><br />

        <label>Start Date:</label>
        <input type="datetime-local" name="startDate"
          value={formData.startDate} onChange={handleChange} required />
        <br /><br />

        <label>End Date:</label>
        <input type="datetime-local" name="endDate"
          value={formData.endDate} onChange={handleChange} required />
        <br /><br />

        <input type="number" name="capacity" placeholder="Capacity"
          min="1" value={formData.capacity} onChange={handleChange} required />
        <br /><br />

        <button type="submit">Create Event</button>
      </form>

      <p>{message}</p>
    </div>
  );
}

export default CreateEvent;
