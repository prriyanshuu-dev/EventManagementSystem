
import { Link, useLocation, useNavigate } from "react-router-dom";

function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();

  const role = localStorage.getItem("role");
  const fullName = localStorage.getItem("fullName");

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    localStorage.removeItem("fullName");
    navigate("/login");
  };

  const isActive = (path) =>
    location.pathname === path ? "nav-link active" : "nav-link";

  return (
    <nav className="main-navbar">
      <Link to="/" className="navbar-brand">
        <span className="navbar-brand-icon">✦</span>
        <span>Event Management <strong>System</strong></span>
      </Link>

      <div className="navbar-links">
        {role === "Participant" && (
          <>
            <Link className={isActive("/events")} to="/events">Events</Link>
            <Link className={isActive("/my-bookings")} to="/my-bookings">My Bookings</Link>
          </>
        )}

        {(role === "Event Organiser" || role === "Super Admin") && (
          <>
            <Link className={isActive("/dashboard")} to="/dashboard">Dashboard</Link>
            <Link className={isActive("/events")} to="/events">Events</Link>
            <Link className={isActive("/create-event")} to="/create-event">Create Event</Link>
            <Link className={isActive("/manage-events")} to="/manage-events">Manage Events</Link>
          </>
        )}
      </div>

      <div className="navbar-user">
        {fullName && (
          <span className="navbar-welcome">
            <span className="user-avatar">
              {fullName.charAt(0).toUpperCase()}
            </span>
            <span>Hi, {fullName.split(" ")[0]}</span>
          </span>
        )}

        {role && (
          <button className="navbar-logout" onClick={handleLogout}>
            Logout <span>↗</span>
          </button>
        )}
      </div>
    </nav>
  );
}

export default Navbar;
