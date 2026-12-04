
import { useEffect, useState } from "react";
import api from "../services/api";

function Dashboard() {
  const [stats, setStats] = useState(null);
  const [message, setMessage] = useState("Loading dashboard...");

  const fullName = localStorage.getItem("fullName");
  const role = localStorage.getItem("role");

  useEffect(() => {
    const fetchDashboard = async () => {
      try {
        const response = await api.get("/Dashboard/summary");
        setStats(response.data);
        setMessage("");
      } catch (error) {
        setMessage("Unable to load dashboard.");
      }
    };

    fetchDashboard();
  }, []);

  const statCards = stats
    ? [
        {
          title: "Total Events",
          value: stats.totalEvents,
          icon: "🎪",
          color: "dashboard-purple",
          description: "Events in your system",
        },
        {
          title: "Total Bookings",
          value: stats.totalBookings,
          icon: "🎟️",
          color: "dashboard-blue",
          description: "All booking records",
        },
        {
          title: "Confirmed Bookings",
          value: stats.confirmedBookings,
          icon: "✓",
          color: "dashboard-green",
          description: "Successfully confirmed",
        },
        {
          title: "Cancelled Bookings",
          value: stats.cancelledBookings,
          icon: "↗",
          color: "dashboard-orange",
          description: "Cancelled booking records",
        },
      ]
    : [];

  return (
    <div className="page-container dashboard-page">

      <section className="dashboard-welcome">
        <div>
          <span className="events-eyebrow">YOUR EVENT SPACE</span>

          <h1>
            Welcome back, <span>{fullName?.split(" ")[0] || "there"}!</span>
          </h1>

          <p>
            Here's what's happening with your events today.
          </p>
        </div>

        <div className="dashboard-welcome-art">
          <span>✦</span>
          <div>🎉</div>
        </div>
      </section>

      <section className="dashboard-overview">
        <div>
          <span className="form-eyebrow">OVERVIEW</span>
          <h2 className="page-heading">Dashboard Statistics</h2>
          <p className="page-subtitle">
            Track your event activities at a glance.
          </p>
        </div>

        <span className="dashboard-role">
          {role === "Super Admin" ? "🛡️ Super Admin" : "✨ Event Organiser"}
        </span>
      </section>

      {message && (
        <div className="dashboard-message card">
          <p>{message}</p>
        </div>
      )}

      {stats && (
        <div className="dashboard-stats-grid">
          {statCards.map((card) => (
            <div className={`dashboard-stat-card ${card.color}`} key={card.title}>
              <div className="dashboard-stat-top">
                <span>{card.title}</span>
                <div className="dashboard-stat-icon">{card.icon}</div>
              </div>

              <h2>{card.value ?? 0}</h2>

              <p>{card.description}</p>
            </div>
          ))}
        </div>
      )}

      <section className="dashboard-bottom-card">
        <div className="dashboard-bottom-icon">🚀</div>
        <div>
          <h3>Make every event memorable!</h3>
          <p>
            Keep track of your bookings and event activities
            from one place.
          </p>
        </div>
      </section>

    </div>
  );
}

export default Dashboard;
