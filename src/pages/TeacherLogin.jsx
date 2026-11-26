
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { loginTeacher } from "../data/teacherAccounts";

function TeacherLogin() {
  const [teacherId, setTeacherId] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const navigate = useNavigate();

  function handleLogin(e) {
    e.preventDefault();

    const teacher = loginTeacher(teacherId, password);

    if (!teacher) {
      setError("Invalid Teacher ID or Password");
      return;
    }

    sessionStorage.setItem(
      "loggedInTeacher",
      JSON.stringify(teacher)
    );

    navigate("/teacher-dashboard");
  }

  return (
    <div className="teacher-login-page">
      <div className="teacher-login-card">
        <div className="teacher-login-icon">👩‍🏫</div>

        <h1>Teacher Portal</h1>
        <p>Login to manage your availability</p>

        <form onSubmit={handleLogin}>
          <label>Teacher ID</label>

          <input
            type="text"
            placeholder="Enter ID (one, two, three)"
            value={teacherId}
            onChange={(e) => setTeacherId(e.target.value)}
            required
          />

          <label>Password</label>

          <input
            type="password"
            placeholder="Enter password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          {error && (
            <p className="teacher-login-error">{error}</p>
          )}

          <button type="submit">
            Login
          </button>
        </form>

        <button
          className="teacher-back-button"
          onClick={() => navigate("/")}
        >
          Back to Home
        </button>
      </div>
    </div>
  );
}

export default TeacherLogin;
