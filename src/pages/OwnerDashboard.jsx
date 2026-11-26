import { useState } from "react";
import { useNavigate, Navigate } from "react-router-dom";
import { getTeachers, saveTeachers } from "../data/teachers";

function OwnerDashboard() {
  const navigate = useNavigate();

  const isOwnerLoggedIn =
    sessionStorage.getItem("ownerLoggedIn") === "true";

  const [teachers, setTeachers] = useState(() => getTeachers());

  const [name, setName] = useState("");
  const [subject, setSubject] = useState("");
  const [qualification, setQualification] = useState("");
  const [editId, setEditId] = useState(null);

  function clearForm() {
    setEditId(null);
    setName("");
    setSubject("");
    setQualification("");
  }

  function handleLogout() {
    sessionStorage.removeItem("ownerLoggedIn");
    navigate("/owner-login");
  }

  function handleSubmit(e) {
    e.preventDefault();

    if (!name.trim() || !subject.trim() || !qualification.trim()) {
      alert("Please fill in all fields.");
      return;
    }

    let updatedTeachers;

    if (editId !== null) {
      updatedTeachers = teachers.map((teacher) =>
        teacher.id === editId
          ? {
              ...teacher,
              name: name.trim(),
              subject: subject.trim(),
              qualification: qualification.trim()
            }
          : teacher
      );
    } else {
      const newTeacher = {
        id: Date.now(),
        name: name.trim(),
        subject: subject.trim(),
        qualification: qualification.trim()
      };

      updatedTeachers = [...teachers, newTeacher];
    }

    saveTeachers(updatedTeachers);
    setTeachers(updatedTeachers);

    alert(
      editId !== null
        ? "Teacher updated successfully!"
        : "Teacher added successfully!"
    );

    clearForm();
  }

  function editTeacher(teacher) {
    setEditId(teacher.id);
    setName(teacher.name);
    setSubject(teacher.subject);
    setQualification(teacher.qualification);

    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function deleteTeacher(id) {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this teacher?"
    );

    if (!confirmDelete) return;

    const updatedTeachers = teachers.filter(
      (teacher) => teacher.id !== id
    );

    saveTeachers(updatedTeachers);
    setTeachers(updatedTeachers);

    if (editId === id) {
      clearForm();
    }

    alert("Teacher deleted successfully!");
  }

  if (!isOwnerLoggedIn) {
    return <Navigate to="/owner-login" replace />;
  }

  return (
    <div className="owner-dashboard">
      <header className="owner-header">
        <h1>Green Valley School</h1>
        <p>Owner Admin Dashboard</p>

        <button type="button" onClick={handleLogout}>
          Logout
        </button>
      </header>

      <div className="owner-content">
        <h2>Teacher Management</h2>

        <div className="owner-form-card">
          <h3>
            {editId !== null ? "Update Teacher" : "Add New Teacher"}
          </h3>

          <form onSubmit={handleSubmit}>
            <input
              type="text"
              placeholder="Teacher Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />

            <input
              type="text"
              placeholder="Subject"
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              required
            />

            <input
              type="text"
              placeholder="Qualification"
              value={qualification}
              onChange={(e) => setQualification(e.target.value)}
              required
            />

            <button type="submit">
              {editId !== null ? "Update Teacher" : "Add Teacher"}
            </button>

            {editId !== null && (
              <button type="button" onClick={clearForm}>
                Cancel
              </button>
            )}
          </form>
        </div>

        <h3>Teacher List ({teachers.length})</h3>

        <div className="owner-teacher-list">
          {teachers.map((teacher) => (
            <div className="owner-teacher-card" key={teacher.id}>
              <div>
                <h4>{teacher.name}</h4>
                <p>
                  <strong>Subject:</strong> {teacher.subject}
                </p>
                <p>
                  <strong>Qualification:</strong> {teacher.qualification}
                </p>
              </div>

              <div className="owner-actions">
                <button
                  type="button"
                  onClick={() => editTeacher(teacher)}
                >
                  Edit
                </button>

                <button
                  type="button"
                  onClick={() => deleteTeacher(teacher.id)}
                >
                  Delete
                </button>
              </div>
            </div>
          ))}

          {teachers.length === 0 && (
            <p>No teachers available. Add a new teacher.</p>
          )}
        </div>
      </div>
    </div>
  );
}

export default OwnerDashboard;