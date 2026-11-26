
import { useState } from "react";
import students from "../data/students";

function StudentLogin() {
  const [studentId, setStudentId] = useState("");
  const [password, setPassword] = useState("");
  const [loggedInStudent, setLoggedInStudent] = useState(null);
  const [error, setError] = useState("");

  const handleLogin = () => {
    const student = students.find(
      (item) =>
        item.id === Number(studentId) &&
        item.password === password
    );

    if (student) {
      setLoggedInStudent(student);
      setError("");
    } else {
      setError("Invalid Student ID or Password!");
    }
  };

  const handleLogout = () => {
    setLoggedInStudent(null);
    setStudentId("");
    setPassword("");
    setError("");
  };

  const total = loggedInStudent
    ? Object.values(loggedInStudent.marks).reduce(
        (sum, mark) => sum + mark,
        0
      )
    : 0;

  const average = loggedInStudent
    ? total / Object.keys(loggedInStudent.marks).length
    : 0;

  return (
    <section className="student-login" id="student-login">
      <div className="section-heading">
        <span className="section-label">STUDENT ACCOUNT</span>
        <h2>Student Login</h2>
        <p>Login to view your academic information.</p>
      </div>

      {!loggedInStudent ? (
        <div className="login-card">
          <h2>Welcome Back!</h2>
          <p>Enter your student credentials.</p>

          <input
            type="number"
            min="1"
            max="10"
            placeholder="Student ID"
            value={studentId}
            onChange={(e) => setStudentId(e.target.value)}
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <button onClick={handleLogin}>Login</button>

          {error && <p className="login-error">{error}</p>}

          <small>Demo password: 1234</small>
        </div>
      ) : (
        <div className="login-success">
          <h2>Login Successful!</h2>

          <h3>{loggedInStudent.name}</h3>

          <p>
            <strong>Student ID:</strong> {loggedInStudent.id}
          </p>

          <p>
            <strong>Class:</strong> {loggedInStudent.className}
          </p>

          <p>
            <strong>Department:</strong> {loggedInStudent.department}
          </p>

          <p>
            <strong>Attendance:</strong> {loggedInStudent.attendance}%
          </p>

          <h3>Academic Results</h3>

          {Object.entries(loggedInStudent.marks).map(
            ([subject, mark]) => (
              <div className="mark-row" key={subject}>
                <span>{subject}</span>
                <strong>{mark}/100</strong>
              </div>
            )
          )}

          <div className="result-summary">
            <p>
              Total Marks: <strong>{total}/500</strong>
            </p>

            <p>
              Average: <strong>{average.toFixed(2)}%</strong>
            </p>

            <h3 className={average >= 35 ? "result-pass" : "result-fail"}>
              {average >= 35 ? "PASS" : "FAIL"}
            </h3>
          </div>

          <button onClick={handleLogout}>Logout</button>
        </div>
      )}
    </section>
  );
}

export default StudentLogin;
