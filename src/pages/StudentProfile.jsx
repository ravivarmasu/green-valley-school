function StudentProfile() {
  return (
    <div className="profile-container">
      <div className="profile-card">
        <img
          src="https://i.pravatar.cc/300?img=12"
          alt="Student Profile"
          className="profile-image"
        />

        <h2>Student Name</h2>
        <p><strong>Age:</strong> 20</p>
        <p><strong>Department:</strong> Computer Science</p>
        <p><strong>Role:</strong> Student</p>
      </div>
    </div>
  );
}

export default StudentProfile;