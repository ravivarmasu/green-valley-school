
function DepartmentCard({ name, description, icon }) {
  return (
    <div className="department-card">
      <div className="department-icon">{icon}</div>

      <h3>{name}</h3>

      <p>{description}</p>

      <button className="department-button">
        Learn More
      </button>
    </div>
  );
}

export default DepartmentCard;
