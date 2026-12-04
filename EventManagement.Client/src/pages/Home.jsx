
import { Link } from "react-router-dom";

function Home() {
  const role = localStorage.getItem("role");

  return (
    <div className="home-page">

      <section className="home-hero">
        <div className="home-hero-content">
          <span className="home-eyebrow">
            ✦ CREATE · CONNECT · CELEBRATE
          </span>

          <h1>
            Every Event Has
            <br />
            A <span>Story.</span>
            <br />
            Make Yours Special.
          </h1>

          <p>
            Discover exciting events, connect with people and
            create unforgettable experiences — all in one place.
          </p>

          <div className="home-hero-actions">
            <Link to="/events" className="home-primary-button">
              Explore Events →
            </Link>

            {!role && (
              <Link to="/register" className="home-secondary-button">
                Get Started
              </Link>
            )}
          </div>

          <div className="home-trust-text">
            ✨ Discover events. Make memories. Have fun.
          </div>
        </div>

        <div className="home-hero-visual">
          <div className="home-circle circle-one"></div>
          <div className="home-circle circle-two"></div>

          <div className="home-floating-card floating-top">
            🎉 <span>Let's Celebrate!</span>
          </div>

          <div className="home-main-illustration">
            <span>🎪</span>
            <div>Make Memories</div>
          </div>

          <div className="home-floating-card floating-bottom">
            ✨ <span>Something Amazing Awaits</span>
          </div>
        </div>
      </section>

      <section className="home-features">
        <div className="home-section-heading">
          <span>WHAT WE OFFER</span>
          <h2>Everything You Need for Great Events</h2>
          <p>One platform. Endless possibilities.</p>
        </div>

        <div className="home-feature-grid">

          <div className="home-feature-card">
            <div className="home-feature-icon purple-bg">🎟️</div>
            <h3>Discover Events</h3>
            <p>Explore exciting events and find experiences that interest you.</p>
          </div>

          <div className="home-feature-card">
            <div className="home-feature-icon pink-bg">📅</div>
            <h3>Easy Bookings</h3>
            <p>Book your favourite events and manage your reservations easily.</p>
          </div>

          <div className="home-feature-card">
            <div className="home-feature-icon blue-bg">🎯</div>
            <h3>Manage Events</h3>
            <p>Create, organise and manage events from one convenient dashboard.</p>
          </div>

        </div>
      </section>

      <section className="home-how-section">
        <div className="home-section-heading">
          <span>GET STARTED</span>
          <h2>Making Events Simple</h2>
          <p>Just three simple steps to get started.</p>
        </div>

        <div className="home-steps-grid">
          <div className="home-step">
            <span>01</span>
            <h3>Create an Account</h3>
            <p>Register and get access to the platform.</p>
          </div>

          <div className="home-step">
            <span>02</span>
            <h3>Explore or Create</h3>
            <p>Discover events or organise your own.</p>
          </div>

          <div className="home-step">
            <span>03</span>
            <h3>Enjoy the Experience</h3>
            <p>Book events and make memorable moments.</p>
          </div>
        </div>
      </section>

      <section className="home-bottom-cta">
        <div>
          <h2>Ready to Make Something Amazing?</h2>
          <p>Your next great experience is just one click away.</p>
        </div>

        <Link to="/events" className="home-cta-button">
          Explore Events →
        </Link>
      </section>

      <footer className="home-footer">
        <div className="home-footer-brand">
          ✦ Event Management System
        </div>
        <p>Bringing people and experiences together.</p>
        <span>© 2026 Event Management System. All rights reserved.</span>
      </footer>

    </div>
  );
}

export default Home;
