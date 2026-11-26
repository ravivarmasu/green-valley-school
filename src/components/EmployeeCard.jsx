
function EmployeeCard({ name, subject, qualification, image }) {
  return (
    <div className="employee-card">
      <img src={image} alt={name} />

      <h3>{name}</h3>

      <p className="employee-subject">{subject}</p>

      <p>{qualification}</p>

      <span className="employee-status">Faculty Member</span>
    </div>
  );
}

export default EmployeeCard;
