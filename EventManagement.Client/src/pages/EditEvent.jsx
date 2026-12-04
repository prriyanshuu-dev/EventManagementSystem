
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
    setMessage("");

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
    <div className="page-container create-event-page">

      <section className="create-event-header edit-event-header">
        <div>
          <span className="events-eyebrow">MAKE IT EVEN BETTER</span>
          <h1>Edit Your <span>Event.</span></h1>
          <p>Update your event information and keep everything up to date.</p>
        </div>

        <div className="create-event-art">✏️</div>
      </section>

      {message && (
        <div className="edit-event-message">{message}</div>
      )}

      {!message && (
        <div className="create-event-form-card card">

          <div className="create-form-heading">
            <div className="create-form-icon">✦</div>
            <div>
              <h2>Update Event Information</h2>
              <p>Make changes to your event details below.</p>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="create-event-form">

            <div className="create-form-section-title">
              <span>01</span>
              Basic Details
            </div>

            <div className="create-form-field">
              <label htmlFor="edit-title">Event Title</label>
              <input
                id="edit-title"
                name="title"
                placeholder="Enter event title"
                value={formData.title}
                onChange={handleChange}
                required
              />
            </div>

            <div className="create-form-field">
              <label htmlFor="edit-description">Event Description</label>
              <textarea
                id="edit-description"
                name="description"
                placeholder="Describe your event..."
                value={formData.description}
                onChange={handleChange}
                rows={5}
                required
              />
            </div>

            <div className="create-form-field">
              <label htmlFor="edit-location">Event Location</label>
              <input
                id="edit-location"
                name="location"
                placeholder="Enter event location"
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
                <label htmlFor="edit-start">Start Date & Time</label>
                <input
                  id="edit-start"
                  type="datetime-local"
                  name="startDate"
                  value={formData.startDate}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="create-form-field">
                <label htmlFor="edit-end">End Date & Time</label>
                <input
                  id="edit-end"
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
              <label htmlFor="edit-capacity">Maximum Participants</label>
              <input
                id="edit-capacity"
                type="number"
                name="capacity"
                min="1"
                value={formData.capacity}
                onChange={handleChange}
                required
              />
              <small>Set the maximum number of participants.</small>
            </div>

            <div className="create-form-actions">
              <button
                type="button"
                className="create-cancel-button"
                onClick={() => navigate("/manage-events")}
              >
                Cancel
              </button>

              <button type="submit" className="create-submit-button">
                Save Changes <span>→</span>
              </button>
            </div>

          </form>
        </div>
      )}

    </div>
  );
}

export default EditEvent;
