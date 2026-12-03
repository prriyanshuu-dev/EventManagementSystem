import { Link, useNavigate } from "react-router-dom";

function Navbar() {
  const navigate = useNavigate();
  const role = localStorage.getItem("role");
  const fullName = localStorage.getItem("fullName");

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    localStorage.removeItem("fullName");
    navigate("/login");
  };

  return (
    <nav>
      <h2>Event Management System</h2>

      {fullName && <span>Welcome, {fullName}</span>}

      {role === "Participant" && (
        <>
          <Link to="/events">Events</Link>{" "}
          <Link to="/my-bookings">My Bookings</Link>
        </>
      )}

      {(role === "Event Organiser" || role === "Super Admin") && (
        <>
          <Link to="/dashboard">Dashboard</Link>{" "}
          <Link to="/events">Events</Link>{" "}
          <Link to="/create-event">Create Event</Link>
          <Link to="/manage-events">Manage Events</Link>
        </>
      )}

      {role && <button onClick={handleLogout}>Logout</button>}
    </nav>
  );
}

export default Navbar;
