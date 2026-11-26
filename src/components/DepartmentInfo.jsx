
function DepartmentInfo({ department, students }) {
  return (
    <div className="info-card">
      <h2>Department Information</h2>

      <p>Department: {department}</p>
      <p>Total Students: {students}</p>
    </div>
  );
}

export default DepartmentInfo;
