
function StudentInfo({ name, className, attendance }) {
  return (
    <div className="info-card">
      <h2>Student Information</h2>

      <p>Name: {name}</p>
      <p>Class: {className}</p>
      <p>Attendance: {attendance}%</p>
    </div>
  );
}

export default StudentInfo;

