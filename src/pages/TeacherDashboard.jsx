
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  getTeacherAvailability,
  saveTeacherAvailability
} from "../data/teacherAvailability";

function TeacherDashboard() {
  const navigate = useNavigate();

  const [teacher] = useState(() => {
    const saved = sessionStorage.getItem("loggedInTeacher");
    return saved ? JSON.parse(saved) : null;
  });

  const [status, setStatus] = useState(() => {
    if (!teacher) return "Not Updated";

    const records = getTeacherAvailability();

    const current = records.find(
      (item) => String(item.id) === String(teacher.teacherId)
    );

    return current?.status || "Not Updated";
  });

  if (!teacher) {
    return (
      <div className="teacher-dashboard">
        <h2>Please login first</h2>
        <button onClick={() => navigate("/teacher-login")}>
          Go to Login
        </button>
      </div>
    );
  }

  function updateAvailability(newStatus) {
    const records = getTeacherAvailability();

    const updatedRecords = records.map((item) =>
      String(item.id) === String(teacher.teacherId)
        ? { ...item, status: newStatus }
        : item
    );

    saveTeacherAvailability(updatedRecords);
    setStatus(newStatus);
  }

  function logout() {
    sessionStorage.removeItem("loggedInTeacher");
    navigate("/teacher-login");
  }

  return (
    <div className="teacher-dashboard">
      <div className="teacher-dashboard-card">

        <h1>Teacher Dashboard</h1>
        <p>Welcome to Green Valley School</p>

        <div className="teacher-profile">
          <div className="teacher-avatar">👩‍🏫</div>

          <h2>{teacher.name}</h2>

          <p>Teacher ID: {teacher.loginId}</p>

          <p>
            Subject: {teacher.subject || "Not Available"}
          </p>

          <p>
            Qualification: {teacher.qualification || "Not Available"}
          </p>
        </div>

        <hr />

        <h2>My Availability</h2>

        <p>Current Status: <strong>{status}</strong></p>

        <div className="availability-buttons">
          <button onClick={() => updateAvailability("Available")}>
            Available
          </button>

          <button onClick={() => updateAvailability("Busy")}>
            Busy
          </button>

          <button onClick={() => updateAvailability("Offline")}>
            Offline
          </button>
        </div>

        <p className="availability-message">
          Your availability has been saved when you select a status.
        </p>

        <button className="teacher-logout" onClick={logout}>
          Logout
        </button>

      </div>
    </div>
  );
}

export default TeacherDashboard;
