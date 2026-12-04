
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
    setMessage("");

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
    <div className="page-container create-event-page">

      <section className="create-event-header">
        <div>
          <span className="events-eyebrow">BRING YOUR IDEAS TO LIFE</span>
          <h1>Create Something <span>Amazing.</span></h1>
          <p>Plan your next event and make it memorable.</p>
        </div>

        <div className="create-event-art">🎪</div>
      </section>

      <div className="create-event-form-card card">

        <div className="create-form-heading">
          <div className="create-form-icon">✦</div>
          <div>
            <h2>Event Information</h2>
            <p>Enter the details of your new event below.</p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="create-event-form">

          <div className="create-form-section-title">
            <span>01</span>
            Basic Details
          </div>

          <div className="create-form-field">
            <label htmlFor="event-title">Event Title</label>
            <input
              id="event-title"
              type="text"
              name="title"
              placeholder="Enter your event title"
              value={formData.title}
              onChange={handleChange}
              required
            />
          </div>

          <div className="create-form-field">
            <label htmlFor="event-description">Event Description</label>
            <textarea
              id="event-description"
              name="description"
              placeholder="Tell people what your event is about..."
              value={formData.description}
              onChange={handleChange}
              rows={5}
              required
            />
          </div>

          <div className="create-form-field">
            <label htmlFor="event-location">Event Location</label>
            <input
              id="event-location"
              type="text"
              name="location"
              placeholder="Enter venue or location"
              value={formData.location}
              onChange={handleChange}
              required
            />
          </div>

          <div className="create-form-divider"></div>

          <div className="create-form-section-title">
            <span>02</span>
            Date & Timing
          </div>

          <div className="create-form-row">
            <div className="create-form-field">
              <label htmlFor="event-start">Start Date & Time</label>
              <input
                id="event-start"
                type="datetime-local"
                name="startDate"
                value={formData.startDate}
                onChange={handleChange}
                required
              />
            </div>

            <div className="create-form-field">
              <label htmlFor="event-end">End Date & Time</label>
              <input
                id="event-end"
                type="datetime-local"
                name="endDate"
                value={formData.endDate}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          <div className="create-form-divider"></div>

          <div className="create-form-section-title">
            <span>03</span>
            Event Capacity
          </div>

          <div className="create-form-field capacity-field">
            <label htmlFor="event-capacity">Maximum Participants</label>
            <input
              id="event-capacity"
              type="number"
              name="capacity"
              min="1"
              value={formData.capacity}
              onChange={handleChange}
              required
            />
            <small>Set the maximum number of people who can book this event.</small>
          </div>

          {message && (
            <div className="create-event-error">{message}</div>
          )}

          <div className="create-form-actions">
            <button
              type="button"
              className="create-cancel-button"
              onClick={() => navigate("/events")}
            >
              Cancel
            </button>

            <button type="submit" className="create-submit-button">
              Create Event <span>→</span>
            </button>
          </div>

        </form>
      </div>

    </div>
  );
}

export default CreateEvent;
