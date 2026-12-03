import { useEffect, useState } from "react";
import api from "../services/api";

function Dashboard() {
  const [stats, setStats] = useState(null);
  const [message, setMessage] = useState("Loading dashboard...");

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

  
  return (
    <div style={{ padding: "25px" }}>
      <h1>Event Management Dashboard</h1>
      <p>Overview of your event activities</p>

      {message && <p>{message}</p>}

      {stats && (
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
          gap: "20px",
          marginTop: "25px"
        }}>

          <div style={{ background: "#e3f2fd", padding: "25px", borderRadius: "12px" }}>
            <h3>Total Events</h3>
            <h1>{stats.totalEvents}</h1>
          </div>

          <div style={{ background: "#e8f5e9", padding: "25px", borderRadius: "12px" }}>
            <h3>Total Bookings</h3>
            <h1>{stats.totalBookings}</h1>
          </div>

          <div style={{ background: "#fff3e0", padding: "25px", borderRadius: "12px" }}>
            <h3>Confirmed Bookings</h3>
            <h1>{stats.confirmedBookings}</h1>
          </div>

          <div style={{ background: "#ffebee", padding: "25px", borderRadius: "12px" }}>
            <h3>Cancelled Bookings</h3>
            <h1>{stats.cancelledBookings}</h1>
          </div>

        </div>
      )}
    </div>
  );

}

export default Dashboard;