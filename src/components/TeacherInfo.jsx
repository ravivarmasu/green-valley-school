
function TeacherInfo({ name, subject, experience }) {
  return (
    <div className="info-card">
      <h2>Teacher Information</h2>

      <p>Name: {name}</p>
      <p>Subject: {subject}</p>
      <p>Experience: {experience} years</p>
    </div>
  );
}

export default TeacherInfo;


