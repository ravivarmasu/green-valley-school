
import { useState } from "react";
import students from "../data/students";

function StudentPortal() {
  const [studentId, setStudentId] = useState("");
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [searched, setSearched] = useState(false);

  const handleSearch = () => {
    const student = students.find(
      (item) => item.id === Number(studentId)
    );

    setSelectedStudent(student || null);
    setSearched(true);
  };

  return (
    <section className="student-portal" id="student-portal">

      <div className="portal-heading">
        <span>STUDENT INFORMATION</span>
        <h2>Student Academic Portal</h2>
        <p>View your personal and academic information.</p>
      </div>

      <div className="student-search">
        <input
          type="number"
          min="1"
          max="10"
          placeholder="Enter Student ID (1 - 10)"
          value={studentId}
          onChange={(e) => {
            setStudentId(e.target.value);
            setSelectedStudent(null);
            setSearched(false);
          }}
          onKeyDown={(e) => {
            if (e.key === "Enter") handleSearch();
          }}
        />

        <button onClick={handleSearch}>Search</button>
      </div>

      {searched && !selectedStudent && (
        <p className="invalid-message">
          Invalid Student ID! Please enter an ID between 1 and 10.
        </p>
      )}

      {selectedStudent && (
        <div className="academic-dashboard">

          {/* STUDENT PROFILE */}
          <div className="dashboard-card profile-card">
            <div className="profile-top">
              <div className="profile-avatar">
                {selectedStudent.name.charAt(0)}
              </div>

              <div>
                <h2>{selectedStudent.name}</h2>
                <span className="status-active">Active Student</span>
              </div>
            </div>

            <div className="profile-details">
              <div>
                <span>Student ID</span>
                <strong>{selectedStudent.id}</strong>
              </div>

              <div>
                <span>Class</span>
                <strong>{selectedStudent.className}</strong>
              </div>

              <div>
                <span>Department</span>
                <strong>{selectedStudent.department}</strong>
              </div>

              <div>
                <span>Academic Year</span>
                <strong>2026 - 2027</strong>
              </div>
            </div>
          </div>

          {/* ATTENDANCE GRAPH */}
          <div className="dashboard-card attendance-card">
            <h3>Attendance Overview</h3>
            <p className="card-subtitle">Overall school attendance</p>

            <div
              className="attendance-chart"
              style={{
                "--attendance": `${selectedStudent.attendance}%`
              }}
            >
              <div className="chart-inner">
                <strong>{selectedStudent.attendance}%</strong>
                <span>Present</span>
              </div>
            </div>

            <div className="attendance-legend">
              <div>
                <span className="legend-dot present-dot"></span>
                Present
                <strong>{selectedStudent.attendance}%</strong>
              </div>

              <div>
                <span className="legend-dot absent-dot"></span>
                Remaining
                <strong>{100 - selectedStudent.attendance}%</strong>
              </div>
            </div>
          </div>

          {/* SUBJECTS */}
          <div className="dashboard-card subjects-card">
            <h3>Enrolled Subjects</h3>
            <p className="card-subtitle">
              Subjects included in the academic curriculum
            </p>

            <div className="subject-grid">
              {Object.keys(selectedStudent.marks).map((subject) => (
                <div className="subject-item" key={subject}>
                  <span className="subject-icon">📘</span>
                  <strong>{subject}</strong>
                  <span className="subject-status">Enrolled</span>
                </div>
              ))}
            </div>
          </div>

        </div>
      )}

    </section>
  );
}

export default StudentPortal;
