import { BrowserRouter, Route, Routes } from "react-router-dom";
import "./App.css";
import Navbar from "./components/Navbar";
import ProtectedRoute from "./components/ProtectedRoute";
import CreateEvent from "./pages/CreateEvent";
import Dashboard from "./pages/Dashboard";
import EditEvent from "./pages/EditEvent";
import EventDetails from "./pages/EventDetails";
import Events from "./pages/Events";
import Home from "./pages/Home";
import Login from "./pages/LoginPage";
import ManageEvents from "./pages/ManageEvents";
import MyBookings from "./pages/MyBookings";
import RegisterPage from "./pages/RegisterPage";

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/events/:id" element={<EventDetails />} />
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute allowedRoles={["Event Organiser", "Super Admin"]}>
              <Dashboard />
            </ProtectedRoute>
          }
        />
        <Route path="/events" element={<Events />} />
        <Route
          path="/create-event"
          element={
            <ProtectedRoute allowedRoles={["Event Organiser", "Super Admin"]}>
              <CreateEvent />
            </ProtectedRoute>
          }
        />
        <Route
          path="/manage-events"
          element={
            <ProtectedRoute allowedRoles={["Event Organiser", "Super Admin"]}>
              <ManageEvents />
            </ProtectedRoute>
          }
        />
        <Route
          path="/edit-event/:id"
          element={
            <ProtectedRoute allowedRoles={["Event Organiser", "Super Admin"]}>
              <EditEvent />
            </ProtectedRoute>
          }
        />
        <Route
          path="/my-bookings"
          element={
            <ProtectedRoute allowedRoles={["Participant"]}>
              <MyBookings />
            </ProtectedRoute>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
