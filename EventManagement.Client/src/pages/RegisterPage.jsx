
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../services/api";

function RegisterPage() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    password: "",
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
      await api.post("/Auth/register", formData);
      alert("Registration successful! Please login.");
      navigate("/login");
    } catch (error) {
      setMessage(
        error.response?.data?.message ||
        "Registration failed. Please try again."
      );
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-layout">

        <section className="auth-visual">
          <div className="auth-brand">
            <span className="brand-icon">✦</span>
            <span>Event Management System</span>
          </div>

          <div className="auth-visual-content">
            <span className="auth-tagline">YOUR JOURNEY STARTS HERE</span>

            <h1>
              Join the fun.
              <br />
              <span>Create</span>
              <br />
              memories.
            </h1>

            <p>
              Become part of an exciting community.
              Discover events, meet new people and
              make every moment memorable.
            </p>

            <div className="floating-event-card">
              <span className="event-card-icon">🌟</span>
              <div>
                <strong>New experiences await!</strong>
                <small>One account. Endless possibilities.</small>
              </div>
            </div>
          </div>

          <div className="auth-decoration auth-decoration-one"></div>
          <div className="auth-decoration auth-decoration-two"></div>

          <div className="auth-footer">
            Your events, your experiences, your memories.
          </div>
        </section>

        <section className="auth-form-section">
          <div className="auth-form-wrapper">

            <div className="auth-mobile-brand">
              ✦ Event Management System
            </div>

            <span className="form-eyebrow">GET STARTED</span>

            <h2>Create account</h2>

            <p className="form-description">
              Fill in your details to join us.
            </p>

            <form onSubmit={handleSubmit} className="auth-form">

              <label htmlFor="register-name">Full name</label>
              <input
                id="register-name"
                type="text"
                name="fullName"
                placeholder="Enter your full name"
                value={formData.fullName}
                onChange={handleChange}
                required
              />

              <label htmlFor="register-email">Email address</label>
              <input
                id="register-email"
                type="email"
                name="email"
                placeholder="you@example.com"
                value={formData.email}
                onChange={handleChange}
                required
              />

              <label htmlFor="register-password">Password</label>
              <input
                id="register-password"
                type="password"
                name="password"
                placeholder="Minimum 8 characters"
                value={formData.password}
                onChange={handleChange}
                minLength={8}
                required
              />

              {message && (
                <div className="auth-error">
                  {message}
                </div>
              )}

              <button type="submit" className="auth-submit">
                Create my account <span>→</span>
              </button>

            </form>

            <p className="auth-switch">
              Already have an account?
              <Link to="/login"> Login here</Link>
            </p>

          </div>
        </section>

      </div>
    </div>
  );
}

export default RegisterPage;
