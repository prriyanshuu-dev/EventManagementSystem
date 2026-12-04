
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../services/api";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setMessage("");

    try {
      const response = await api.post("/Auth/login", {
        email,
        password,
      });

      localStorage.setItem("token", response.data.token);
      localStorage.setItem("role", response.data.role);
      localStorage.setItem("fullName", response.data.fullName);

      if (response.data.role === "Participant") {
        navigate("/events");
      } else {
        navigate("/dashboard");
      }
    } catch (error) {
      setMessage(error.response?.data?.message || "Login failed");
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-layout">

        <section className="auth-visual">
          <div className="auth-brand">
            <span className="brand-icon">✦</span>
            <span>Eventify</span>
          </div>

          <div className="auth-visual-content">
            <span className="auth-tagline">MAKE EVERY MOMENT COUNT</span>

            <h1>
              Great events.
              <br />
              <span>Unforgettable</span>
              <br />
              memories.
            </h1>

            <p>
              Discover exciting events, connect with people
              and create memories that last forever.
            </p>

            <div className="floating-event-card">
              <span className="event-card-icon">🎉</span>
              <div>
                <strong>Something exciting awaits!</strong>
                <small>Your next experience starts here.</small>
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
              ✦ Eventify
            </div>

            <span className="form-eyebrow">WELCOME BACK</span>
            <h2>Let's get you in!</h2>
            <p className="form-description">
              Enter your details to access your account.
            </p>

            <form onSubmit={handleLogin} className="auth-form">
              <label htmlFor="login-email">Email address</label>
              <input
                id="login-email"
                type="email"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />

              <label htmlFor="login-password">Password</label>
              <input
                id="login-password"
                type="password"
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />

              {message && (
                <div className="auth-error">
                  {message}
                </div>
              )}

              <button type="submit" className="auth-submit">
                Login to your account <span>→</span>
              </button>
            </form>

            <p className="auth-switch">
              Don't have an account?
              <Link to="/register"> Create one</Link>
            </p>
          </div>
        </section>

      </div>
    </div>
  );
}

export default Login;
